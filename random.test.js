import { describe, it } from 'node:test';
import assert from 'node:assert';
import { getRandomInt, getRandomFloat } from './random.js';

describe('getRandomInt', () => {
  it('should return an integer within range (1-10)', () => {
    const result = getRandomInt(1, 10);
    assert.strictEqual(Number.isInteger(result), true);
    assert.ok(result >= 1 && result <= 10, `Result ${result} not in range [1, 10]`);
  });

  it('should return an integer within range (5-20)', () => {
    const result = getRandomInt(5, 20);
    assert.strictEqual(Number.isInteger(result), true);
    assert.ok(result >= 5 && result <= 20, `Result ${result} not in range [5, 20]`);
  });

  it('should return min when min equals max', () => {
    const result = getRandomInt(5, 5);
    assert.strictEqual(result, 5);
  });

  it('should work with negative numbers', () => {
    const result = getRandomInt(-10, -5);
    assert.strictEqual(Number.isInteger(result), true);
    assert.ok(result >= -10 && result <= -5, `Result ${result} not in range [-10, -5]`);
  });

  it('should work with mixed sign numbers', () => {
    const result = getRandomInt(-5, 5);
    assert.strictEqual(Number.isInteger(result), true);
    assert.ok(result >= -5 && result <= 5, `Result ${result} not in range [-5, 5]`);
  });

  it('should handle floating point min/max by ceiling/flooring', () => {
    const result = getRandomInt(1.5, 4.9);
    assert.strictEqual(Number.isInteger(result), true);
    assert.ok(result >= 2 && result <= 4, `Result ${result} not in range [2, 4]`);
  });
});

describe('getRandomFloat', () => {
  it('should return a float within range (0-1)', () => {
    const result = getRandomFloat(0, 1);
    assert.strictEqual(typeof result, 'number');
    assert.ok(result >= 0 && result <= 1, `Result ${result} not in range [0, 1]`);
  });

  it('should return a float within range (10-20)', () => {
    const result = getRandomFloat(10, 20);
    assert.strictEqual(typeof result, 'number');
    assert.ok(result >= 10 && result <= 20, `Result ${result} not in range [10, 20]`);
  });

  it('should return min when min equals max', () => {
    const result = getRandomFloat(5, 5);
    assert.strictEqual(result, 5);
  });

  it('should work with negative numbers', () => {
    const result = getRandomFloat(-10, -5);
    assert.strictEqual(typeof result, 'number');
    assert.ok(result >= -10 && result <= -5, `Result ${result} not in range [-10, -5]`);
  });

  it('should work with mixed sign numbers', () => {
    const result = getRandomFloat(-5, 5);
    assert.strictEqual(typeof result, 'number');
    assert.ok(result >= -5 && result <= 5, `Result ${result} not in range [-5, 5]`);
  });

  it('should return a number (float type check)', () => {
    const result = getRandomFloat(0, 10);
    assert.strictEqual(typeof result, 'number');
    assert.ok(!Number.isNaN(result), 'Result should not be NaN');
  });
});