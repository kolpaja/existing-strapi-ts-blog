/**
 * umrah-trip controller
 */

import { factories } from '@strapi/strapi'
import { buildSlugSource } from '../utils/slug';

export default factories.createCoreController('api::umrah-trip.umrah-trip', ({ strapi }) => ({
  async publish(ctx) {
    const { documentId } = ctx.params;
    const uid = 'api::umrah-trip.umrah-trip';

    const draft = await strapi.documents(uid).findOne({ documentId, status: 'draft' });

    if (!draft) {
      return ctx.notFound();
    }

    if (!draft.slug) {
      const uidService = strapi.plugin('content-manager').service('uid');

      const slug = await uidService.generateUIDField({
        contentTypeUID: uid,
        field: 'slug',
        data: { ...draft, title: buildSlugSource(draft) },
      });

      await strapi.documents(uid).update({ documentId, status: 'draft', data: { slug } });
    }

    const { entries } = await strapi.documents(uid).publish({
      documentId,
    });

    ctx.body = { data: entries[0] };
  },
}));
