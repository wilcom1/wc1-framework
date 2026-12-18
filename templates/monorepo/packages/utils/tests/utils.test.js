const utils = require('../src/index');

describe('Utils Package', () => {
  test('should format date', () => {
    const date = new Date('2024-01-15');
    expect(utils.formatDate(date)).toBe('2024-01-15T00:00:00.000Z');
  });

  test('should capitalize string', () => {
    expect(utils.capitalize('hello')).toBe('Hello');
  });

  test('should have sleep function', () => {
    expect(typeof utils.sleep).toBe('function');
  });
});