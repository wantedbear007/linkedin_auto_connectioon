/**
 * Random number utilities for human-like behavior
 */

/**
 * Generate a random integer between min and max (inclusive)
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate a random float between min and max
 */
export function randomFloat(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Randomly choose between two scroll directions (occasionally scroll up like humans do)
 */
export function randomScrollDirection() {
  // 85% chance to scroll down, 15% chance to scroll up (humans sometimes scroll back)
  return Math.random() > 0.15 ? 1 : -1;
}

/**
 * Generate a random scroll distance (small, human-like movements)
 */
export function randomScrollDistance() {
  // Random scroll between 50-300px (humans don't scroll in huge chunks)
  return randomInt(50, 300);
}

/**
 * Choose a random element from an array
 */
export function randomChoice(array) {
  return array[randomInt(0, array.length - 1)];
}

/**
 * Add some jitter to a base value (±20% variation)
 */
export function addJitter(baseValue) {
  const variation = baseValue * 0.2;
  return baseValue + randomFloat(-variation, variation);
}

