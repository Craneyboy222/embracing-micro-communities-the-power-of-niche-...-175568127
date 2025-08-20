/* Event configuration */

export const EVENT_CONFIG = {
  maxEventsPerDay: 5,
  notification: {
    enabled: true,
    methods: ['email', 'push'], // Options: 'email', 'push'
    emailTemplate: 'event-notification.html'
  },
  logging: {
    level: 'info', // Options: 'debug', 'info', 'warn', 'error'
    format: 'json'
  }
};
