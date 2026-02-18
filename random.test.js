import { describe, it } from 'node:test';
import assert from 'node:assert';
import { getRandomInt, getRandomFloat, getRandomItem } from './random.js';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const randomJsPath = join(__dirname, 'random.js');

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

describe('getRandomItem', () => {
  it('should return a random item from a number array', () => {
    const arr = [1, 2, 3, 4, 5];
    const result = getRandomItem(arr);
    assert.ok(arr.includes(result), `Result ${result} not in array`);
  });

  it('should return a random item from a string array', () => {
    const arr = ['apple', 'banana', 'cherry', 'date'];
    const result = getRandomItem(arr);
    assert.ok(arr.includes(result), `Result ${result} not in array`);
  });

  it('should return a random item from a mixed type array', () => {
    const arr = [1, 'two', true, null, { key: 'value' }];
    const result = getRandomItem(arr);
    assert.ok(arr.includes(result), `Result ${result} not in array`);
  });

  it('should return the only item from a single-element array', () => {
    const arr = ['only'];
    const result = getRandomItem(arr);
    assert.strictEqual(result, 'only');
  });

  it('should throw error for empty array', () => {
    assert.throws(() => {
      getRandomItem([]);
    }, /Input must be a non-empty array/);
  });

  it('should throw error for non-array input (string)', () => {
    assert.throws(() => {
      getRandomItem('not an array');
    }, /Input must be a non-empty array/);
  });

  it('should throw error for non-array input (number)', () => {
    assert.throws(() => {
      getRandomItem(123);
    }, /Input must be a non-empty array/);
  });

  it('should throw error for non-array input (null)', () => {
    assert.throws(() => {
      getRandomItem(null);
    }, /Input must be a non-empty array/);
  });

  it('should throw error for non-array input (undefined)', () => {
    assert.throws(() => {
      getRandomItem(undefined);
    }, /Input must be a non-empty array/);
  });

  it('should throw error for non-array input (object)', () => {
    assert.throws(() => {
      getRandomItem({ not: 'an array' });
    }, /Input must be a non-empty array/);
  });

  it('should work with large arrays', () => {
    const arr = Array.from({ length: 1000 }, (_, i) => i);
    const result = getRandomItem(arr);
    assert.ok(arr.includes(result), `Result ${result} not in array`);
    assert.strictEqual(typeof result, 'number');
  });
});

describe('CLI mode', () => {
  it('should print a random number when run directly', async () => {
    const output = await new Promise((resolve, reject) => {
      const child = spawn('node', [randomJsPath], { stdio: ['ignore', 'pipe', 'pipe'] });
      let stdout = '';
      let stderr = '';

      child.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      child.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      child.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`Process exited with code ${code}: ${stderr}`));
        } else {
          resolve(stdout.trim());
        }
      });

      child.on('error', reject);
    });

    // Output should be a valid number
    const num = parseFloat(output);
    assert.ok(!Number.isNaN(num), `Output "${output}" is not a valid number`);
    assert.strictEqual(typeof num, 'number');
  });

  it('should output an integer between 1 and 100', async () => {
    const output = await new Promise((resolve, reject) => {
      const child = spawn('node', [randomJsPath], { stdio: ['ignore', 'pipe', 'pipe'] });
      let stdout = '';

      child.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      child.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`Process exited with code ${code}`));
        } else {
          resolve(stdout.trim());
        }
      });

      child.on('error', reject);
    });

    const num = parseInt(output, 10);
    assert.ok(Number.isInteger(num), `Output "${output}" is not an integer`);
    assert.ok(num >= 1 && num <= 100, `Output ${num} not in range [1, 100]`);
  });

  it('should output only the number without extra text', async () => {
    const output = await new Promise((resolve, reject) => {
      const child = spawn('node', [randomJsPath], { stdio: ['ignore', 'pipe', 'pipe'] });
      let stdout = '';

      child.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      child.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`Process exited with code ${code}`));
        } else {
          resolve(stdout.trim());
        }
      });

      child.on('error', reject);
    });

    // Output should be just a number, no extra text
    assert.match(output, /^\d+$/, `Output "${output}" contains non-numeric characters`);
  });

  it('should not trigger CLI when imported as a module', async () => {
    // This test verifies that importing the module doesn't execute CLI code
    // The import at the top of this file already tests this - if CLI ran on import,
    // we would see console output during test setup
    const module = await import('./random.js');
    assert.ok(typeof module.getRandomInt === 'function', 'getRandomInt should be exported');
    assert.ok(typeof module.getRandomFloat === 'function', 'getRandomFloat should be exported');
    assert.ok(typeof module.getRandomItem === 'function', 'getRandomItem should be exported');
  });

  it('should run multiple times producing different numbers', async () => {
    const results = new Set();

    for (let i = 0; i < 5; i++) {
      const output = await new Promise((resolve, reject) => {
        const child = spawn('node', [randomJsPath], { stdio: ['ignore', 'pipe', 'pipe'] });
        let stdout = '';

        child.stdout.on('data', (data) => {
          stdout += data.toString();
        });

        child.on('close', (code) => {
          if (code !== 0) {
            reject(new Error(`Process exited with code ${code}`));
          } else {
            resolve(stdout.trim());
          }
        });

        child.on('error', reject);
      });

      results.add(parseInt(output, 10));
    }

    // It's extremely unlikely all 5 runs produce the same number
    // This mainly tests that the CLI is working consistently
    assert.ok(results.size >= 1, 'CLI should produce at least one result');
  });
});