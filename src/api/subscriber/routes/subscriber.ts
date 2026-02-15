/**
 * subscriber router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::subscriber.subscriber', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
    create: { auth: false }, // Allow public subscription
    update: { auth: false },
    delete: { auth: false },
  },
});
