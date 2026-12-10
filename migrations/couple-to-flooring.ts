'use strict';

/*
 * One-time migration (2.0.0): couple became the website of the business and
 * its management moved to the flooring app (estimates, price list) and the
 * erp (customers, quotes, projects, invoices).
 *
 *   Couple Customer      → the core Customer it already linked (1.9.0); a
 *                          row from before 1.9.0 gets its Customer here.
 *                          Its category and source go onto the estimate.
 *   Couple Work Category → Flooring Work Category, and
 *   Couple Work          → Flooring Work: the price of every work both
 *                          catalogs share (rate, minimum charge, active) is
 *                          the business's own and replaces the template's;
 *                          a work only couple had that a migrated quote uses
 *                          comes over inactive, so the line keeps its link.
 *   Couple Pricing Config → Flooring Pricing Config: the project rules both
 *                          share (minimum, rush, volume tiers) keep the
 *                          business's values.
 *   Couple Quote (+ lines) → Flooring Estimate (+ lines), same number, and
 *                          its erp Quote written from the estimate as it
 *                          was SAVED (what the customer saw), with the
 *                          quote's state and dates.
 *   Signature Requests of couple quotes → the Quote.
 *   Couple Manager / Couple User holders → Flooring Manager (whoever
 *                          managed couple) or Flooring User; the couple roles
 *                          are taken away: only the Administrator edits the site.
 *
 * Old tables survive the update as orphans (the installer removes only the
 * entity records), so they are read with knex. They are dropped, together
 * with their grants and workflows, only when nothing failed; otherwise they
 * stay and the next update retries. Idempotent.
 */

import crypto from 'node:crypto';
import { loopar, CHILD_POSITION_COLUMN, PermissionManager } from 'loopar';

const ESTIMATE = 'Flooring Estimate';
const ESTIMATE_LINE = 'Flooring Estimate Line';
const OLD = {
  quote: 'Couple Quote',
  line: 'Couple Quote Line',
  customer: 'Couple Customer',
  work: 'Couple Work',
  category: 'Couple Work Category',
  rules: 'Couple Pricing Config',
};
/** Tables of earlier couple versions (zones/extras quote model) nothing reads anymore. */
const LEGACY = ['Couple Add-on', 'Couple Quote Zone', 'Couple Quote Extra', 'Couple Quote Customer'];
const ROLES = { 'Couple Manager': 'Flooring Manager', 'Couple User': 'Flooring User' };
/** Values of a work that belong to the business, not to the template's catalog. */
const PRICE_FIELDS = ['rate', 'min_charge', 'active'];
const RULE_FIELDS = ['rate', 'active', 'tier_from_sqft', 'tier_to_sqft'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const q = () => loopar.db.qx();
// A knex SchemaBuilder accumulates statements: take a fresh one per call.
const schema = () => q().schema;
const has = async (table?) => await schema().hasTable(table);
const columns = async (table?) => new Set<any>(Object.keys(await q()(table).columnInfo()));
const clean = (v?) => String(v ?? '').trim().replace(/\s+/g, ' ');
const alive = (query?, cols?) => (cols.has('__deleted_at__') ? query.whereNull('__deleted_at__') : query);
/** Only the keys the target table has (the old ones may carry orphan columns). */
const fit = (row?, cols?, skip = ['id']) => Object.fromEntries(Object.entries(row).filter(([k]) => cols.has(k) && !skip.includes(k)));

export async function moveCoupleToFlooring() {
  if (!(await has(OLD.quote)) && !(await has(OLD.work)) && !(await has(OLD.customer))) return;
  if (!(await has(ESTIMATE)) || !loopar.getRef('Quote')) {
    console.error('[couple migration] the flooring app and the erp must be installed first: nothing moved');
    return;
  }

  let failed = 0;
  const step = async (label?, fn?) => {
    try {
      failed += (await fn()) || 0;
    } catch (e) {
      failed++;
      console.error(`[couple migration] ${label} failed:`, e.message);
    }
  };

  const customers = new Map<any, any>();
  await step('customers', async () => await mapCustomers(customers));
  const used = await usedCatalog();
  await step('price list', async () => await moveCatalog(used));
  await step('quotes', async () => await moveQuotes(customers));
  await step('signature requests', async () => {
    if (await has('Signature Request')) await q()('Signature Request').where({ document: OLD.quote }).update({ document: 'Quote' });
  });
  await step('roles', moveRoles);

  if (failed) {
    console.error(`[couple migration] ${failed} problem(s): the old couple tables stay until the next update retries`);
    return;
  }
  await forget();
  console.log('[couple migration] couple is now a website: its management lives in flooring and the erp');
}

/* --------------------------------------------------------------- customers */

/** Couple Customer name → { customer, client_category, lead_source }. Returns the failures. */
async function mapCustomers(map?) {
  if (!(await has(OLD.customer))) return 0;
  const cols = await columns(OLD.customer);
  let failed = 0;
  for (const row of await alive(q()(OLD.customer).select('*'), cols)) {
    try {
      const customer = row.customer || await customerFor(row);
      map.set(row.name, { customer, client_category: row.client_category || row.customer_type || null, lead_source: row.source || null });
    } catch (e) {
      failed++;
      console.error(`[couple migration] Couple Customer ${row.name}: no Customer:`, e.message);
    }
  }
  return failed;
}

/** A Customer for a Couple Customer row from before 1.9.0 (its own name/email columns). */
async function customerFor(row?) {
  const company = clean(row.company);
  const person = clean(row.full_name);
  const rawEmail = clean(row.email).toLowerCase();
  const email = EMAIL_RE.test(rawEmail) ? rawEmail : '';
  const customer_name = company || person || email || row.name;
  if (email) {
    const found = await loopar.db.getAll('Customer', ['name'], { email, customer_name });
    if (found.length) return found[0].name;
  }
  const { createCustomer } = await loopar.api('Customer');
  return await createCustomer({
    customer_name,
    customer_type: company ? 'Company' : 'Individual',
    email: email || undefined,
    phone: clean(row.phone) || undefined,
    address: clean(row.address) || undefined,
    city: clean(row.city) || undefined,
    state: clean(row.state) || undefined,
    zip_code: clean(row.zip_code) || undefined,
    notes: rawEmail && !email ? `Email (invalid, from Couple Customer): ${rawEmail}` : undefined,
    contact_name: person || undefined,
  });
}

/* --------------------------------------------------------------- price list */

/** Works and categories the quotes still to migrate point at. */
async function usedCatalog() {
  const used = { works: new Set<any>(), categories: new Set<any>() };
  if (!(await has(OLD.line))) return used;
  for (const line of await q()(OLD.line).where({ parent_document: OLD.quote }).select('work', 'category')) {
    if (line.work) used.works.add(line.work);
    if (line.category) used.categories.add(line.category);
  }
  return used;
}

async function moveCatalog(used?) {
  if (await has(OLD.category)) {
    const cols = await columns('Flooring Work Category');
    const known = new Set<any>((await q()('Flooring Work Category').select('name')).map((r) => r.name));
    for (const row of await alive(q()(OLD.category).select('*'), await columns(OLD.category))) {
      if (known.has(row.name) || !used.categories.has(row.name)) continue;
      await q()('Flooring Work Category').insert({ ...fit(row, cols), active: 0, __document_status__: 'Active' });
    }
  }

  if (await has(OLD.work)) {
    const cols = await columns('Flooring Work');
    const known = new Set<any>((await q()('Flooring Work').select('name')).map((r) => r.name));
    let priced = 0;
    for (const row of await alive(q()(OLD.work).select('*'), await columns(OLD.work))) {
      if (known.has(row.name)) {
        const values = Object.fromEntries(PRICE_FIELDS.filter((f) => cols.has(f) && row[f] !== undefined && row[f] !== null).map((f) => [f, row[f]]));
        if (Object.keys(values).length) priced += await q()('Flooring Work').where({ name: row.name }).update(values);
      } else if (used.works.has(row.name)) {
        await q()('Flooring Work').insert({ ...fit(row, cols), active: 0, __document_status__: 'Active' });
      }
    }
    if (priced) console.log(`[couple migration] ${priced} works keep the business's prices`);
  }

  if (await has(OLD.rules)) {
    const cols = await columns('Flooring Pricing Config');
    const known = new Set<any>((await q()('Flooring Pricing Config').select('name')).map((r) => r.name));
    for (const row of await alive(q()(OLD.rules).select('*'), await columns(OLD.rules))) {
      if (!known.has(row.name)) continue; // the old option-based rules have no place in the flooring model
      const values = Object.fromEntries(RULE_FIELDS.filter((f) => cols.has(f) && row[f] !== undefined).map((f) => [f, row[f]]));
      if (Object.keys(values).length) await q()('Flooring Pricing Config').where({ name: row.name }).update(values);
    }
  }
  return 0;
}

/* ------------------------------------------------------------------ quotes */

async function moveQuotes(customers?) {
  if (!(await has(OLD.quote))) return 0;
  const oldCols = await columns(OLD.quote);
  const estimateCols = await columns(ESTIMATE);
  const lineCols = await columns(ESTIMATE_LINE);
  const hasLines = await has(OLD.line);

  const { compileStored, loadCatalog } = await loopar.api(ESTIMATE);
  const { writeGeneratedQuote } = await loopar.api('Quote');
  const catalog = await loadCatalog();

  let moved = 0;
  let failed = 0;
  for (const row of await alive(q()(OLD.quote).select('*'), oldCols)) {
    try {
      let estimate = await q()(ESTIMATE).where({ name: row.name }).first();
      if (!estimate) {
        const owner = customers.get(row.customer);
        const customer = owner?.customer || (await loopar.db.count('Customer', row.customer) ? row.customer : null);
        if (!customer) throw new Error(`customer ${row.customer || '(none)'} not found`);

        const values = {
          ...fit(row, estimateCols),
          customer,
          client_category: owner?.client_category || null,
          lead_source: owner?.lead_source || null,
          status: row.status || 'Draft',
          quote: null,
          tax_scope: 'materials',
          __document_status__: 'Active',
        };
        await q()(ESTIMATE).insert(values);
        estimate = await q()(ESTIMATE).where({ name: row.name }).first();

        const lines = hasLines
          ? await q()(OLD.line).where({ parent_id: row.id, parent_document: OLD.quote }).orderBy(CHILD_POSITION_COLUMN).orderBy('id')
          : [];
        for (const line of lines) {
          await q()(ESTIMATE_LINE).insert({ ...fit(line, lineCols), parent_id: estimate.id, parent_document: ESTIMATE });
        }
      }

      if (!estimate.quote) {
        const stored = await q()(ESTIMATE_LINE).where({ parent_id: estimate.id, parent_document: ESTIMATE }).orderBy('id');
        const { lines, adjustments } = compileStored(estimate, stored, catalog);
        const name = await loopar.db.count('Quote', estimate.name) ? estimate.name : await writeGeneratedQuote({
          name: estimate.name, series: 'CQ',
          generator: { document: ESTIMATE, name: estimate.name },
          customer: estimate.customer, title: estimate.service_type || 'Flooring job',
          project_address: estimate.project_address, city: estimate.city, zip_code: estimate.zip_code,
          quote_date: estimate.quote_date, valid_until: estimate.valid_until,
          lines, adjustments,
          discount_percent: estimate.discount_percent, deposit_percent: estimate.deposit_percent,
          notes: estimate.notes, terms: estimate.terms,
        });
        const state: Record<string, any> = { status: row.status || 'Draft' };
        for (const column of ['sent_at', 'decided_at']) if (row[column]) state[column] = row[column];
        await q()('Quote').where({ name }).update(state);
        await q()(ESTIMATE).where({ id: estimate.id }).update({ quote: name, status: state.status });
        moved++;
      }
    } catch (e) {
      failed++;
      console.error(`[couple migration] quote ${row.name}: not moved:`, e.message);
    }
  }
  if (moved) console.log(`[couple migration] ${moved} quotes are flooring estimates with their erp Quote`);
  return failed;
}

/* ------------------------------------------------------------------- roles */

async function moveRoles() {
  if (!(await has('User Role'))) return 0;
  const rows = await q()('User Role').whereIn('role', Object.keys(ROLES)).whereNull('__deleted_at__').select('name', 'user', 'role');
  const users = [...new Set<any>(rows.map((r) => r.user))];
  for (const user of users) {
    // One role per person: whoever managed couple manages flooring.
    const held = new Set<any>(rows.filter((r) => r.user === user).map((r) => r.role));
    const to = held.has('Couple Manager') ? ROLES['Couple Manager'] : ROLES['Couple User'];
    if (!(await loopar.db.count('Role', to))) continue;
    if (!(await q()('User Role').where({ user, role: to }).whereNull('__deleted_at__').first('id'))) {
      await loopar.db.insertRow('User Role', { name: `k${crypto.randomBytes(5).toString('hex').slice(0, 9)}`, user, role: to });
    }
    // The site is edited by the Administrator only: staff keep the management roles.
    for (const row of rows.filter((r) => r.user === user)) await loopar.db.deleteRow('User Role', row.name, { force: true });
    await PermissionManager.reload(user).catch(() => {});
  }
  return 0;
}

/* ----------------------------------------------------------------- cleanup */

/** What the tenant kept of the couple management: tables, grants, workflows. */
async function forget() {
  const entities = [...Object.values(OLD), ...LEGACY];
  if (await has('Permission')) {
    // Names matched in JS: MySQL compares case-insensitively.
    const grants = (await q()('Permission').select('id', 'document')).filter((p) => entities.includes(p.document));
    if (grants.length) await q()('Permission').whereIn('id', grants.map((p) => p.id)).delete();
  }
  if (await has('Workflow')) {
    const ids = (await q()('Workflow').select('id', 'document')).filter((w) => entities.includes(w.document)).map((w) => w.id);
    if (ids.length) {
      for (const child of ['Workflow State', 'Workflow Transition']) {
        if (await has(child)) await q()(child).where({ parent_document: 'Workflow' }).whereIn('parent_id', ids).delete();
      }
      await q()('Workflow').whereIn('id', ids).delete();
    }
  }
  // Children first: a database with foreign keys refuses the parent while they exist.
  for (const table of [OLD.line, OLD.quote, OLD.customer, OLD.work, OLD.category, OLD.rules, ...LEGACY]) {
    if (await has(table)) await schema().dropTable(table);
  }
}
