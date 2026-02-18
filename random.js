/**
 * Random Number Generator Utility
 * Exports functions for generating random integers, floats, and array items.
 * CLI mode: prints a random number when run directly with node random.js
 */

import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

/**
 * Generate a random integer between min and max (inclusive)
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Random integer
 */
export function getRandomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}

/**
 * Generate a random float between min and max
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Random float
 */
export function getRandomFloat(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Get a random item from an array
 * @param {Array} array - Array to pick from
 * @returns {*} Random item from the array
 */
export function getRandomItem(array) {
  if (!Array.isArray(array) || array.length === 0) {
    throw new Error('Input must be a non-empty array');
  }
  const index = getRandomInt(0, array.length - 1);
  return array[index];
}

// CLI mode: print a random number when run directly
const isMainModule = import.meta.url === `file://${process.argv[1]}`;
if (isMainModule) {
  const randomNum = getRandomInt(1, 100);
  console.log(`Random number: ${randomNum}`);
}