/**
 * subscriber controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::subscriber.subscriber', ({ strapi }) => ({
  async create(ctx) {
    // Handle both { data: { email } } and { email } formats
    const requestData = ctx.request.body.data || ctx.request.body;
    const { email, name } = requestData;

    if (!email) {
      return ctx.badRequest('Email is required');
    }

    // Check if email already exists
    const existing = await strapi.entityService.findMany('api::subscriber.subscriber', {
      filters: { email },
    });

    if (existing && existing.length > 0) {
      return ctx.badRequest('This email is already subscribed');
    }

    // Create new subscriber
    try {
      const entry = await strapi.entityService.create('api::subscriber.subscriber', {
        data: {
          email,
          name: name || null,
          status: 'active',
          subscribedAt: new Date(),
        },
      });

      return ctx.created({ data: entry });
    } catch (error) {
      console.error('Subscriber creation error:', error);
      return ctx.badRequest('Failed to create subscriber');
    }
  },
}));
