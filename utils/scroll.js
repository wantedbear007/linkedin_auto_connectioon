/**
 * Human-like scrolling utilities
 */

import { randomScrollDirection, randomScrollDistance } from './random.js';

/**
 * Smooth scroll a random distance in a random direction
 * Simulates human scrolling behavior
 */
export function humanScroll() {
  const direction = randomScrollDirection();
  const distance = randomScrollDistance() * direction;
  
  // Use smooth scroll behavior
  window.scrollBy({
    top: distance,
    behavior: 'smooth'
  });
  
  // Return a promise that resolves after scroll completes
  return new Promise(resolve => {
    // Wait for smooth scroll to complete (rough estimate)
    setTimeout(resolve, Math.abs(distance) * 2 + 200);
  });
}

/**
 * Scroll to bring an element into view (if needed)
 * Uses native scrollIntoView with smooth behavior
 */
export function scrollToElement(element) {
  if (!element) return Promise.resolve();
  
  element.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
  
  return new Promise(resolve => {
    // Wait for scroll to complete
    setTimeout(resolve, 500);
  });
}

/**
 * Small random scroll (micro-movement)
 */
export function microScroll() {
  const distance = randomScrollDistance() * 0.3; // Smaller movement
  window.scrollBy({
    top: distance,
    behavior: 'smooth'
  });
  
  return new Promise(resolve => setTimeout(resolve, 300));
}

