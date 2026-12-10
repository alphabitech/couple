
'use strict';

import {CoreInstaller} from 'loopar';
import {moveCoupleToFlooring} from './migrations/couple-to-flooring.ts';

/**
 * Couple Hardwood Floors — the website of the business. Since 2.0.0 the app
 * holds only the site (pages, services, portfolio, menu); estimates, the
 * price list, quotes, projects and invoices are the flooring app's and the
 * erp's (`requires: flooring`, which brings the erp).
 */
export default class installer extends CoreInstaller {
    constructor(props){
        super(props);
    }

    async install(reinstall = false) {
        const result = await super.install(reinstall);
        // Update from 1.x: the management data moves to flooring / erp.
        // Idempotent; delete once every tenant is past 2.0.0.
        if (reinstall) await moveCoupleToFlooring();
        return result;
    }
}
