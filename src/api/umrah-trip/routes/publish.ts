/**
 * umrah-trip custom routes
 */

export default {
  routes: [
    {
      method: 'POST',
      path: '/umrah-trips/:documentId/actions/publish',
      handler: 'umrah-trip.publish',
      config: {
        policies: [],
      },
    },
  ],
};
