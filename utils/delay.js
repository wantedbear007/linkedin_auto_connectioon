/**
 * Human-like delay utilities
 */

/**
 * Create a promise that resolves after a random delay
 * @param {number} minMs - Minimum delay in milliseconds
 * @param {number} maxMs - Maximum delay in milliseconds
 */
export function randomDelay(minMs, maxMs) {
  const delay = Math.floor(Math.random() * (maxMs - minMs) + minMs);
  return new Promise(resolve => setTimeout(resolve, delay));
}

/**
 * Short idle pause (for micro-interactions)
 */
export function idlePause() {
  // Random pause between 500-1500ms
  return randomDelay(500, 1500);
}

/**
 * Hesitation pause before clicking (humans hesitate)
 */
export function hesitationPause() {
  // Random pause between 800-2000ms
  return randomDelay(800, 2000);
}

/**
 * Cooldown delay (between actions)
 */
export function cooldownDelay(minSeconds, maxSeconds) {
  const minMs = minSeconds * 1000;
  const maxMs = maxSeconds * 1000;
  return randomDelay(minMs, maxMs);
}

/**
 * Long break (after several connections)
 */
export function longBreak() {
  // Random break between 20-40 seconds
  return randomDelay(20000, 40000);
}

