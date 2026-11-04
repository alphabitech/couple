
'use strict';

import {BaseController, loopar, Op, portalIdentity} from 'loopar';
import {createCustomer} from '../../../../../loopar/modules/crm/customers.js';
import {botContext, verifyCaptcha} from 'loopar/core/document/web-form.js';
import {loadCatalog} from './couple-quote.js';
import {num} from '../../pricing-engine.js';

/**
 * Public surface for the website quote calculator.
 *   getCatalog → categories + works visible on the web, plus project rules
 *   submit     → reuses (by email) or creates the core Customer and its Couple
 *                Customer, then creates a Draft Couple Quote
 */
/** Options of Couple Customer.client_category. */
const CLIENT_CATEGORIES = ['Homeowner', 'Contractor', 'Property Manager', 'Realtor', 'Other'];

export default class CoupleQuoteController extends BaseController {
  static publicActions = ['getCatalog', 'submit'];

  // ---- Ownership pilot ------------------------------------------------------
  // A quote is not "created by" the customer (the desk or the public form
  // creates it): its owner is the Couple Customer it belongs to. The logged-in
  // User reaches it through the core portal chain (User → Customer Contact →
  // Customer, see loopar/core/auth/customer-scope.js) and then the Couple
  // Customers that extend those Customers — never by matching emails. Used
  // only when a grant on Couple Quote has scope 'own' (e.g. role "Web User" →
  // Couple Quote:view/list own).
  static ownerField = 'customer';

  async #customerNamesOf(user) {
    if (!user) return [];
    const {customers} = await portalIdentity(user);
    if (!customers.length) return [];
    const rows = await loopar.db.getAll('Couple Customer', ['name'], {customer: {[Op.in]: [...customers]}});
    return rows.map(r => r.name);
  }

  async isOwner(name, user = loopar.auth.user()) {
    const row = await loopar.db.getRow(this.document, name, ['customer']);
    if (!row) return null;
    const mine = await this.#customerNamesOf(user);
    return !!row.customer && mine.includes(row.customer);
  }

  async ownerCondition(user = loopar.auth.user()) {
    const mine = await this.#customerNamesOf(user);
    return {customer: {[Op.in]: mine.length ? mine : ['__nobody__']}};
  }

  async publicActionGetCatalog() {
    const {categories, works, rules} = await loadCatalog();
    const visible = (m) => Object.fromEntries(Object.entries(m).filter(([, r]) => num(r.show_on_web, 1) !== 0));
    // Data endpoint: plain object without `message` so the client keeps the payload.
    return {currency: '$', categories: visible(categories), works: visible(works), rules};
  }

  async publicActionSubmit() {
    const data = this.data || this.body || {};

    // Anti-spam: honeypot → silent success (the bot sees OK, nothing is stored);
    // captcha (ALTCHA/Turnstile) is enforced when an integration is active;
    // fast-fill only gets flagged in internal notes so a human can review it.
    const bot = botContext(data);
    if (bot.honeypot) return await this.success('Quote request received');
    const humanVerified = await verifyCaptcha(loopar, data.captcha_token, this.req?.ip);
    const flags = [];
    if (bot.fastFill && !humanVerified) flags.push('fast-fill: form submitted in under 3s');

    const text = (v, max = 200) => String(v ?? '').trim().replace(/<[^>]*>/g, '').slice(0, max);
    const customerName = await this.#resolveCustomer(data);

    // Only structural input is accepted (work key + quantity + label); every amount
    // is recomputed by the model from the catalog.
    const lines = (Array.isArray(data.lines) ? data.lines : []).slice(0, 100).map((l) => ({
      work: text(l?.work, 80),
      category: text(l?.category, 80),
      area: text(l?.area, 80),
      quantity: Math.min(Math.max(num(l?.quantity), 0), 100000),
      count: Math.min(Math.max(Math.round(num(l?.count, 1)), 1), 10),
      notes: text(l?.notes, 300)
    })).filter((l) => l.work);

    const quote = await loopar.newDocument('Couple Quote', {
      customer: customerName,
      status: 'Draft',
      project_address: text(data.project_address || data.address),
      city: text(data.city, 80),
      zip_code: text(data.zip_code, 20),
      property_type: text(data.property_type, 20) || 'house',
      floor_level: text(data.floor_level, 5) || '1',
      elevator: data.elevator ? 1 : 0,
      occupied: data.occupied ? 1 : 0,
      pets: data.pets ? 1 : 0,
      built_before_1978: text(data.built_before_1978, 10) || 'unknown',
      lines,
      notes: text(data.notes, 3000),
      internal_notes: [
        Number.isFinite(parseFloat(data.estimated_total)) ? `Website estimate shown to customer: $${parseFloat(data.estimated_total).toFixed(2)}` : '',
        ...flags
      ].filter(Boolean).join('\n'),
      source_page: text(data.source_page),
      ip_address: this.req?.ip || '',
      submitted_at: new Date().toISOString()
    });

    await quote.save();

    return await this.success('Quote request received');
  }

  /**
   * Couple Customer for a website submission. The shared data (name, email,
   * phone, address) goes to the core Customer; an existing Customer with the
   * same email is reused (getAll: getDoc only filters by `name`), and gets a
   * Couple Customer if it has none yet.
   */
  async #resolveCustomer(data) {
    const text = (v, max = 200) => String(v ?? '').trim().replace(/<[^>]*>/g, '').slice(0, max);
    const email = text(data.email, 200).toLowerCase();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) loopar.throw('Invalid email address');

    let customer = null;
    if (email) {
      const found = await loopar.db.getAll('Customer', ['name'], {email: email});
      customer = found[0]?.name ?? null;
    }

    if (customer) {
      const extension = await loopar.db.getAll('Couple Customer', ['name'], {customer});
      if (extension.length) return extension[0].name;
    } else {
      const fullName = text(data.full_name || data.customer_name, 140);
      if (!fullName) loopar.throw('Full Name is required');
      customer = await createCustomer({
        customer_name: fullName,
        customer_type: 'Individual',
        email: email || undefined,
        phone: text(data.phone, 40) || undefined,
        address: text(data.address) || undefined,
        city: text(data.city, 80) || undefined,
        zip_code: text(data.zip_code, 20) || undefined
      });
    }

    const coupleCustomer = await loopar.newDocument('Couple Customer', {
      customer,
      client_category: CLIENT_CATEGORIES.includes(data.client_category) ? data.client_category : 'Homeowner',
      source: 'Website'
    });
    await coupleCustomer.save();
    return coupleCustomer.name;
  }
}
