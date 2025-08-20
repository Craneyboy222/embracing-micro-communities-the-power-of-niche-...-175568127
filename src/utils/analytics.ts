/* Analytics utilities */

import { Analytics, Event } from 'analytics-node';

const analytics = new Analytics('YOUR_WRITE_KEY');

export const trackEvent = (userId: string, event: string, properties: object): void => {
  analytics.track({
    userId,
    event,
    properties
  });
};

export const identifyUser = (userId: string, traits: object): void => {
  analytics.identify({
    userId,
    traits
  });
};