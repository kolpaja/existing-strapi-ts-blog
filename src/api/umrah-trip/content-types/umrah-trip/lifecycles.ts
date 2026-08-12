/**
 * umrah-trip lifecycles
 */

import { buildSlugSource } from '../../utils/slug';

export default {
  async beforeCreate(event) {
    const { data } = event.params;

    if (!data.slug) {
      const uidService = strapi.plugin('content-manager').service('uid');

      data.slug = await uidService.generateUIDField({
        contentTypeUID: 'api::umrah-trip.umrah-trip',
        field: 'slug',
        data: { ...data, title: buildSlugSource(data) },
      });
    }
  },
};
