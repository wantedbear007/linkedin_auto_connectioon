/**
 * Popup UI controller
 * Manages user interface and communicates with content script
 */

// DOM elements
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const statusIndicator = document.getElementById('statusIndicator');
const statusText = document.getElementById('statusText');
const connectedCount = document.getElementById('connectedCount');
const remainingCount = document.getElementById('remainingCount');
const maxConnectionsInput = document.getElementById('maxConnections');
const minDelayInput = document.getElementById('minDelay');
const maxDelayInput = document.getElementById('maxDelay');

// State
let isRunning = false;

// Load saved settings
async function loadSettings() {
  try {
    const result = await chrome.storage.local.get([
      'maxConnections',
      'minDelay',
      'maxDelay'
    ]);
    
    if (result.maxConnections) {
      maxConnectionsInput.value = result.maxConnections;
    }
    if (result.minDelay) {
      minDelayInput.value = result.minDelay;
    }
    if (result.maxDelay) {
      maxDelayInput.value = result.maxDelay;
    }
  } catch (error) {
    console.error('[Popup] Error loading settings:', error);
  }
}

// Save settings
async function saveSettings() {
  try {
    await chrome.storage.local.set({
      maxConnections: parseInt(maxConnectionsInput.value),
      minDelay: parseInt(minDelayInput.value),
      maxDelay: parseInt(maxDelayInput.value)
    });
  } catch (error) {
    console.error('[Popup] Error saving settings:', error);
  }
}

// Update status UI
function updateStatus(status, count = 0, remaining = null) {
  // Remove all status classes
  statusIndicator.className = 'status-indicator';
  statusIndicator.classList.add(status.toLowerCase());
  statusText.textContent = status;
  
  // Update counts
  connectedCount.textContent = count;
  remainingCount.textContent = remaining !== null ? remaining : '-';
  
  // Update button states
  if (status === 'Running') {
    startBtn.disabled = true;
    stopBtn.disabled = false;
    isRunning = true;
  } else {
    startBtn.disabled = false;
    stopBtn.disabled = true;
    isRunning = false;
  }
}

// Start automation
async function startAutomation() {
  try {
    // Save current settings
    await saveSettings();
    
    // Get current tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab.url || !tab.url.includes('linkedin.com')) {
      alert('Please navigate to a LinkedIn page first.');
      return;
    }
    
    // Get settings
    const settings = {
      maxConnections: parseInt(maxConnectionsInput.value),
      minDelay: parseInt(minDelayInput.value),
      maxDelay: parseInt(maxDelayInput.value)
    };
    
    // Send start message to content script
    await chrome.tabs.sendMessage(tab.id, {
      action: 'start',
      settings: settings
    });
    
    updateStatus('Running', 0, settings.maxConnections);
  } catch (error) {
    console.error('[Popup] Error starting automation:', error);
    alert('Error starting automation. Make sure you\'re on a LinkedIn page and refresh if needed.');
    updateStatus('Idle', 0, null);
  }
}

// Stop automation
async function stopAutomation() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    await chrome.tabs.sendMessage(tab.id, { action: 'stop' });
    updateStatus('Stopped', parseInt(connectedCount.textContent), null);
  } catch (error) {
    console.error('[Popup] Error stopping automation:', error);
  }
}

// Listen for status updates from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'statusUpdate') {
    updateStatus(
      message.status,
      message.count || 0,
      message.remaining !== undefined ? message.remaining : null
    );
  }
  return true;
});

// Event listeners
startBtn.addEventListener('click', startAutomation);
stopBtn.addEventListener('click', stopAutomation);

// Save settings on input change
maxConnectionsInput.addEventListener('change', saveSettings);
minDelayInput.addEventListener('change', saveSettings);
maxDelayInput.addEventListener('change', saveSettings);

// Initialize
loadSettings();

// Check current status on popup open
chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
  try {
    const [tab] = tabs;
    if (tab.url && tab.url.includes('linkedin.com')) {
      const response = await chrome.tabs.sendMessage(tab.id, { action: 'getStatus' });
      if (response && response.status) {
        updateStatus(
          response.status,
          response.count || 0,
          response.remaining !== undefined ? response.remaining : null
        );
      }
    }
  } catch (error) {
    // Content script not ready, that's okay
    console.log('[Popup] Content script not ready yet');
  }
});

