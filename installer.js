
'use strict';

import {CoreInstaller, loopar} from 'loopar';
import {createCustomer} from '../loopar/modules/crm/customers.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Couple Customer columns that moved to the core Customer (1.9.0). */
const MOVED_COLUMNS = ['full_name', 'email', 'phone', 'company', 'address', 'city', 'state', 'zip_code'];

export default class installer extends CoreInstaller {
    constructor(props){
        super(props);
    }

    /**
     * Application roles (seeded idempotently by CoreInstaller.seedRoles).
     * The "<App> Manager" role (everything in this app, nothing else) comes
     * by convention from CoreInstaller — no need to declare it. Sidebar /
     * module visibility is derived from document grants, so no Module grant
     * is needed either. Declared here:
     *  - Web User (base role from loopar, extended): a portal account sees
     *    and lists only its own quotes (CoupleQuoteController resolves
     *    ownership through the core portal chain User → Customer Contact →
     *    Customer → Couple Customer).
     */
    static roles = [
        {
            name: 'Web User',
            grants: [
                {document: 'Couple Quote', action: 'view', scope: 'own'},
                {document: 'Couple Quote', action: 'list', scope: 'own'},
            ],
        },
    ];

    async install(reinstall = false) {
        const result = await super.install(reinstall);
        if (reinstall) await this.#migrateCustomers();
        return result;
    }

    /**
     * One-time migration (1.9.0): Couple Customer became the app's extension
     * of the core Customer. Its shared data (full_name, email, phone, company,
     * address, city, state, zip_code) moves to a new Customer — a Company named
     * after `company` when there is one (the person becomes its contact),
     * otherwise an Individual named after `full_name` — and the row gets the
     * `customer` link; `customer_type` becomes `client_category`. The old
     * columns survive alterSchema as orphans, so they are read with knex and
     * dropped only when every row migrated (the next update retries).
     * Idempotent; delete once every tenant is past 1.9.0.
     */
    async #migrateCustomers() {
        const TABLE = 'Couple Customer';
        const q = () => loopar.db.qx();
        // A knex SchemaBuilder accumulates statements: take a fresh one per call.
        const schema = () => q().schema;

        try {
            if (!(await schema().hasTable(TABLE))) return;
            const has = async (column) => await schema().hasColumn(TABLE, column);

            if (await has('customer_type') && await has('client_category')) {
                await q()(TABLE).whereNotNull('customer_type').whereNot('customer_type', '')
                    .update({client_category: q().raw('??', ['customer_type'])});
                await schema().alterTable(TABLE, t => t.dropColumn('customer_type'));
            }

            const moved = [];
            for (const column of MOVED_COLUMNS) if (await has(column)) moved.push(column);

            let failed = 0;
            if (moved.length) {
                let query = q()(TABLE).select(['name', ...moved])
                    .where(b => b.whereNull('customer').orWhere('customer', ''));
                if (await has('__deleted_at__')) query = query.whereNull('__deleted_at__');

                for (const row of await query) {
                    try {
                        const customer = await this.#customerFor(row);
                        await q()(TABLE).where({name: row.name}).update({customer});
                    } catch (e) {
                        failed++;
                        console.error(`[Installer couple] Couple Customer ${row.name}: not migrated:`, e.message);
                    }
                }
                if (!failed) console.log('[Installer couple] Couple Customer data moved to Customer');
            }

            // Keep the old columns while anything is still to migrate.
            if (failed) return;
            if (moved.length) await schema().alterTable(TABLE, t => t.dropColumns(...moved));
        } catch (e) {
            console.error('[Installer couple] Couple Customer migration failed:', e.message);
        }
    }

    /**
     * Core Customer for an old Couple Customer row. Reuses one with the same
     * name and email (a previous run that stopped before linking the row).
     */
    async #customerFor(row) {
        const clean = (v) => String(v ?? '').trim();
        const company = clean(row.company);
        const person = clean(row.full_name);
        const rawEmail = clean(row.email).toLowerCase();
        const email = EMAIL_RE.test(rawEmail) ? rawEmail : '';
        // Same normalization as Customer.beforeSave, so the reuse lookup matches.
        const customer_name = (company || person || email || row.name).replace(/\s+/g, ' ');

        if (email) {
            const found = await loopar.db.getAll('Customer', ['name'], {email, customer_name});
            if (found.length) return found[0].name;
        }

        const name = await createCustomer({
            customer_name,
            customer_type: company ? 'Company' : 'Individual',
            email: email || undefined,
            phone: clean(row.phone) || undefined,
            address: clean(row.address) || undefined,
            city: clean(row.city) || undefined,
            state: clean(row.state) || undefined,
            zip_code: clean(row.zip_code) || undefined,
            // Never lose a value that is not a valid email.
            notes: rawEmail && !email ? `Email (invalid, from Couple Customer): ${rawEmail}` : undefined,
            contact_name: person || undefined,
        });

        // createCustomer adds a contact only with an email; a company's person
        // without one still becomes its contact.
        if (!email && company && person) await this.#addContact(name, {full_name: person, phone: clean(row.phone) || null});
        return name;
    }

    async #addContact(customerName, {full_name, phone}) {
        const contact = await loopar.newDocument('Customer Contact');
        contact.full_name = full_name;
        contact.phone = phone;
        await contact.save();

        const customer = await loopar.getDocument('Customer', customerName);
        customer.contacts = [{contact: contact.name, job_title: null, is_primary: 1}];
        await customer.save();
    }
}
