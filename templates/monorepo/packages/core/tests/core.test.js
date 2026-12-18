const core = require('../src/index');

describe('Core Package', () => {
  test('should have version', () => {
    expect(core.version).toBe('1.0.0');
  });

  test('should have init function', () => {
    expect(typeof core.init).toBe('function');
  });
});