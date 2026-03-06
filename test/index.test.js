const index = require('../index.js');

describe('Temperature Lab Tests', () => {
  test('tot_temperature_in_fahrenheit should be defined', () => {
    expect(index.tot_temperature_in_fahrenheit).toBeDefined();
  });

  test('tot_temperature_in_celsius should be defined', () => {
    expect(index.tot_temperature_in_celsius).toBeDefined();
  });

  test('avg_temperature_in_fahrenheit should be defined', () => {
    expect(index.avg_temperature_in_fahrenheit).toBeDefined();
  });

  test('avg_temperature_in_celsius should be defined', () => {
    expect(index.avg_temperature_in_celsius).toBeDefined();
  });
});
