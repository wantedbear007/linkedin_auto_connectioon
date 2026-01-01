/**
 * Background service worker (Manifest V3)
 * Minimal background script for message routing
 */

// Listen for messages from popup/content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  // Most communication is direct between popup and content script
  // Background script is kept minimal per Manifest V3 best practices
  return true;
});

// Extension installation handler
chrome.runtime.onInstalled.addListener(() => {
  console.log('[LinkedIn Human Connect] Extension installed');
});

