/**
 * Content script - Main automation logic
 * Handles human-like LinkedIn connection requests
 */

// Import utilities (we'll need to bundle these or use inline versions)
// For Manifest V3, we'll inline the utilities to avoid module issues

// Utility functions (inlined for Manifest V3 compatibility)
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min, max) {
  return Math.random() * (max - min) + min;
}

function randomDelay(minMs, maxMs) {
  const delay = Math.floor(Math.random() * (maxMs - minMs) + minMs);
  return new Promise(resolve => setTimeout(resolve, delay));
}

function idlePause() {
  return randomDelay(500, 1500);
}

function hesitationPause() {
  return randomDelay(800, 2000);
}

function cooldownDelay(minSeconds, maxSeconds) {
  const minMs = minSeconds * 1000;
  const maxMs = maxSeconds * 1000;
  return randomDelay(minMs, maxMs);
}

function longBreak() {
  return randomDelay(20000, 40000);
}

function humanScroll() {
  const direction = Math.random() > 0.15 ? 1 : -1; // 85% down, 15% up
  const distance = randomInt(50, 300) * direction;
  
  window.scrollBy({
    top: distance,
    behavior: 'smooth'
  });
  
  return new Promise(resolve => {
    setTimeout(resolve, Math.abs(distance) * 2 + 200);
  });
}

function scrollToElement(element) {
  if (!element) return Promise.resolve();
  
  element.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
  
  return new Promise(resolve => setTimeout(resolve, 500));
}

// State
let isRunning = false;
let currentCount = 0;
let settings = {
  maxConnections: 8,
  minDelay: 6,
  maxDelay: 14
};

// Logging helper
function log(message) {
  console.log(`[LinkedIn Human Connect] ${message}`);
}

// Send status update to popup
function sendStatusUpdate(status, count, remaining) {
  try {
    chrome.runtime.sendMessage({
      action: 'statusUpdate',
      status: status,
      count: count,
      remaining: remaining
    });
  } catch (error) {
    // Popup might be closed, that's okay
  }
}

// Find Connect buttons with multiple selector strategies (resilient to DOM changes)
function findConnectButtons() {
  const buttons = [];
  
  // Strategy 1: Look for buttons with aria-label containing "Connect"
  const ariaLabelButtons = document.querySelectorAll('button[aria-label]');
  ariaLabelButtons.forEach(btn => {
    const ariaLabel = (btn.getAttribute('aria-label') || '').toLowerCase();
    if (ariaLabel.includes('connect') && 
        !ariaLabel.includes('pending') && 
        !ariaLabel.includes('connected') &&
        !ariaLabel.includes('withdraw') &&
        !ariaLabel.includes('message') &&
        btn.offsetParent) { // Visible
      buttons.push(btn);
    }
  });
  
  // Strategy 2: Look for buttons with data-control-name containing "connect"
  const dataControlButtons = document.querySelectorAll('button[data-control-name]');
  dataControlButtons.forEach(btn => {
    const controlName = (btn.getAttribute('data-control-name') || '').toLowerCase();
    if (controlName.includes('connect') && 
        !controlName.includes('withdraw') &&
        btn.offsetParent &&
        !buttons.includes(btn)) {
      // Double check text content
      const text = btn.textContent.trim().toLowerCase();
      if (text.includes('connect') && !text.includes('pending') && !text.includes('connected')) {
        buttons.push(btn);
      }
    }
  });
  
  // Strategy 3: Search all buttons for "Connect" text (fallback)
  if (buttons.length === 0) {
    const allButtons = document.querySelectorAll('button');
    allButtons.forEach(btn => {
      if (!btn.offsetParent) return; // Skip hidden buttons
      
      const text = btn.textContent.trim().toLowerCase();
      const ariaLabel = (btn.getAttribute('aria-label') || '').toLowerCase();
      
      // Check if button text or aria-label contains "Connect"
      if ((text.includes('connect') || ariaLabel.includes('connect')) &&
          !text.includes('pending') && 
          !text.includes('connected') &&
          !text.includes('withdraw') &&
          !text.includes('message') &&
          !text.includes('follow') &&
          !buttons.includes(btn)) {
        buttons.push(btn);
      }
    });
  }
  
  // Strategy 4: Look for specific LinkedIn button classes (more targeted)
  const artdecoButtons = document.querySelectorAll('button.artdeco-button');
  artdecoButtons.forEach(btn => {
    if (!btn.offsetParent || buttons.includes(btn)) return;
    
    const text = btn.textContent.trim().toLowerCase();
    const ariaLabel = (btn.getAttribute('aria-label') || '').toLowerCase();
    
    if ((text.includes('connect') || ariaLabel.includes('connect')) &&
        !text.includes('pending') && 
        !text.includes('connected') &&
        !text.includes('withdraw')) {
      buttons.push(btn);
    }
  });
  
  // Remove duplicates and filter invalid buttons
  const uniqueButtons = Array.from(new Set(buttons)).filter(btn => {
    if (!btn || !btn.offsetParent) return false; // Not visible
    
    const text = btn.textContent.trim().toLowerCase();
    const ariaLabel = (btn.getAttribute('aria-label') || '').toLowerCase();
    const combined = text + ' ' + ariaLabel;
    
    // Must contain "connect" and not be in invalid states
    return combined.includes('connect') && 
           !combined.includes('pending') && 
           !combined.includes('connected') &&
           !combined.includes('withdraw') &&
           !combined.includes('message');
  });
  
  return uniqueButtons;
}

// Find and click "Send without a note" button in modal
async function handleConnectModal() {
  log('Action: Checking for connect modal');
  
  // Wait a bit for modal to appear
  await randomDelay(500, 1000);
  
  // Strategy 1: Look for "Send without a note" button by aria-label
  const allModalButtons = document.querySelectorAll('button[aria-label], button');
  for (const button of allModalButtons) {
    if (!button.offsetParent) continue; // Skip hidden buttons
    
    const ariaLabel = (button.getAttribute('aria-label') || '').toLowerCase();
    const text = button.textContent.trim().toLowerCase();
    
    // Check for "send without" variations
    if ((ariaLabel.includes('send without') || 
         ariaLabel.includes('send without a note') ||
         text.includes('send without')) &&
        !ariaLabel.includes('add a note') &&
        !text.includes('add a note')) {
      
      log('Action: Clicking "Send without a note"');
      
      // Simulate human hesitation before clicking
      await hesitationPause();
      
      // Scroll into view if needed
      await scrollToElement(button);
      
      // Trigger mouse events for realism
      button.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
      await randomDelay(100, 300);
      
      button.click();
      
      // Wait for modal to close
      await randomDelay(1000, 2000);
      return true;
    }
  }
  
  // Strategy 2: Look for primary button in modal (usually the send button)
  const modal = document.querySelector('[role="dialog"], .artdeco-modal, .send-invite');
  if (modal) {
    const primaryButton = modal.querySelector('button.artdeco-button--primary, button[data-control-name="send_invite"]');
    if (primaryButton && primaryButton.offsetParent) {
      log('Action: Clicking primary button in modal');
      await hesitationPause();
      await scrollToElement(primaryButton);
      primaryButton.click();
      await randomDelay(1000, 2000);
      return true;
    }
  }
  
  // Strategy 3: Try pressing Escape as fallback (this will close modal without sending)
  log('Action: Modal handling attempted, continuing');
  await randomDelay(500, 1000);
  
  return false;
}

// Process a single connection request
async function processConnection(button) {
  if (!isRunning) return false;
  
  try {
    log('Action: Processing connection request');
    
    // Scroll to button
    await scrollToElement(button);
    await idlePause();
    
    // Small scroll adjustment (humans don't scroll perfectly)
    await humanScroll();
    await idlePause();
    
    // Hover over the button (human behavior)
    log('Action: Hovering over Connect button');
    button.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
    button.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    await hesitationPause();
    
    // Verify button is still valid before clicking
    if (!isRunning) return false;
    
    const text = button.textContent.trim().toLowerCase();
    if (!text.includes('connect') || text.includes('pending') || text.includes('connected')) {
      log('Action: Button state changed, skipping');
      return false;
    }
    
    // Click the button
    log('Action: Clicking Connect button');
    button.click();
    
    // Wait for modal or response
    await randomDelay(800, 1500);
    
    // Handle modal if it appeared
    if (isRunning) {
      await handleConnectModal();
    }
    
    return true;
  } catch (error) {
    log(`Error processing connection: ${error.message}`);
    return false;
  }
}

// Main automation loop
async function runAutomation() {
  if (isRunning) {
    log('Automation already running');
    return;
  }
  
  isRunning = true;
  currentCount = 0;
  log('Automation started');
  sendStatusUpdate('Running', 0, settings.maxConnections);
  
  let consecutiveFailures = 0;
  const maxFailures = 5;
  
  while (isRunning && currentCount < settings.maxConnections) {
    try {
      // Update remaining count
      const remaining = settings.maxConnections - currentCount;
      sendStatusUpdate('Running', currentCount, remaining);
      
      // Find Connect buttons
      log('Action: Searching for Connect buttons');
      const buttons = findConnectButtons();
      
      if (buttons.length === 0) {
        log('Action: No Connect buttons found, scrolling to load more');
        consecutiveFailures++;
        
        if (consecutiveFailures >= maxFailures) {
          log('Too many failures, stopping');
          break;
        }
        
        // Scroll down to load more content
        await humanScroll();
        await cooldownDelay(settings.minDelay, settings.maxDelay);
        continue;
      }
  
      // Reset failure counter
      consecutiveFailures = 0;
      
      // Take first available button
      const button = buttons[0];
      
      // Process the connection
      const success = await processConnection(button);
      
      if (success) {
        currentCount++;
        log(`Action: Connection ${currentCount}/${settings.maxConnections} completed`);
        
        // Every 3-5 connections, take a longer break
        if (currentCount % randomInt(3, 5) === 0 && currentCount < settings.maxConnections) {
          log('Action: Taking a longer break (human behavior)');
          sendStatusUpdate('Cooling down', currentCount, settings.maxConnections - currentCount);
          await longBreak();
        } else {
          // Normal cooldown between connections
          await cooldownDelay(settings.minDelay, settings.maxDelay);
        }
      } else {
        log('Action: Connection failed, continuing');
        await idlePause();
      }
      
      // Small pause before next iteration
      await idlePause();
      
    } catch (error) {
      log(`Error in automation loop: ${error.message}`);
      await idlePause();
    }
  }
  
  // Automation finished
  isRunning = false;
  
  if (currentCount >= settings.maxConnections) {
    log('Automation completed - reached max connections');
    sendStatusUpdate('Finished', currentCount, 0);
  } else {
    log('Automation stopped');
    sendStatusUpdate('Stopped', currentCount, settings.maxConnections - currentCount);
  }
}

// Stop automation
function stopAutomation() {
  log('Stop requested');
  isRunning = false;
  sendStatusUpdate('Stopped', currentCount, settings.maxConnections - currentCount);
}

// Message listener from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'start') {
    settings = message.settings || settings;
    runAutomation();
    sendResponse({ success: true });
  } else if (message.action === 'stop') {
    stopAutomation();
    sendResponse({ success: true });
  } else if (message.action === 'getStatus') {
    const status = isRunning ? 'Running' : 
                   currentCount > 0 && currentCount >= settings.maxConnections ? 'Finished' :
                   currentCount > 0 ? 'Stopped' : 'Idle';
    sendResponse({
      status: status,
      count: currentCount,
      remaining: settings.maxConnections - currentCount
    });
  }
  return true;
});

log('Content script loaded');

