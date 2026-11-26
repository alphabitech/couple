
'use strict';

import {BaseDocument, loopar, Op} from 'loopar';
import {requestOwnerFilter} from 'loopar/core/auth/record-scope.js';

/**
 * Couple Customer — the app's extension of the core Customer (crm).
 * It keeps only what is specific to Couple (client category, lead source,
 * notes); name, email, phone and address are read from the linked Customer.
 * Its title is therefore the Customer's name: titlesFor / select search
 * resolve through Customer instead of columns of this table.
 */
export default class CoupleCustomer extends BaseDocument {
  async beforeSave() {
    this.customer = String(this.customer ?? '').trim();
    if (!this.customer) loopar.throw('Customer is required');
    const {customerRow} = await loopar.api('Customer');
    if (!await customerRow(this.customer, ['name'])) loopar.throw(`Customer ${this.customer} does not exist`);

    // One Couple Customer per Customer: it is an extension, not a copy.
    const other = await loopar.db.getRow('Couple Customer', {customer: this.customer}, ['name']);
    if (other && other.name !== this.name) loopar.throw(`Customer ${this.customer} already has a Couple Customer (${other.name})`);
  }

  /** `{ [name]: customer_name }` — the title shown by selects, lists and prints. */
  async titlesFor(names) {
    const list = [...new Set([...(names || [])].filter(Boolean).map(String))];
    if (!list.length) return {};
    const rows = await loopar.db.getAll('Couple Customer', ['name', 'customer'], {name: {[Op.in]: list}});
    const {customersByName} = await loopar.api('Customer');
    const customers = await customersByName(rows.map(r => r.customer), ['customer_name']);
    return Object.fromEntries(rows.map(r => [r.name, customers.get(r.customer)?.customer_name || r.name]));
  }

  async getValueDescriptive(name) {
    return (await this.titlesFor([name]))[name] || name;
  }

  /**
   * Options for selects linking Couple Customer: searched by the Customer's
   * name, email or phone (or by the Couple Customer code), labelled with the
   * Customer's name.
   */
  async getListToSelectElement(q = null) {
    const term = String(q ?? '').trim();
    let condition = {};

    if (term) {
      const like = {[Op.like]: `%${term}%`};
      const matches = await loopar.db.getAll('Customer', ['name'], {
        [Op.or]: [{customer_name: like}, {email: like}, {phone: like}]
      });
      const or = [{name: like}];
      if (matches.length) or.push({customer: {[Op.in]: matches.map(m => m.name)}});
      condition = {[Op.or]: or};
    }

    // Same owner scope as the base select list (a grant with scope 'own').
    const scoped = await requestOwnerFilter('Couple Customer');
    if (scoped) condition = Object.keys(condition).length || Object.getOwnPropertySymbols(condition).length ? {[Op.and]: [condition, scoped]} : scoped;

    const rows = (await loopar.db.getAll('Couple Customer', ['name', 'customer'], condition)).slice(0, 20);
    const {customersByName} = await loopar.api('Customer');
    const customers = await customersByName(rows.map(r => r.customer), ['customer_name', 'email']);

    return {
      title_fields: ['customer_name', 'email'],
      rows: rows.map(r => ({
        name: r.name,
        customer_name: customers.get(r.customer)?.customer_name || r.name,
        email: customers.get(r.customer)?.email || ''
      }))
    };
  }
}
