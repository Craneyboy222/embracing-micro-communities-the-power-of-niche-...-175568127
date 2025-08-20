import { expect } from '@playwright/test';

expect.extend({
  toBeVisible: async (received) => {
    const pass = await received.isVisible();
    return {
      message: () => (pass ? 'Element is visible' : 'Element is not visible'),
      pass,
    };
  },
});