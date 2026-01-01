# LinkedIn Human Connect

A Chrome Extension (Manifest V3) that automatically sends LinkedIn connection requests with **human-like behavior** - slow, realistic, and believable.

## ⚠️ Important Disclaimer

This extension is for educational purposes. Use responsibly and in accordance with LinkedIn's Terms of Service. Always:
- Respect rate limits
- Use appropriate delays
- Don't abuse the automation
- Monitor your activity

## 🚀 Features

- **Human-like behavior**: Randomized delays, realistic scrolling, hesitation pauses
- **Safe automation**: Respects LinkedIn's natural request timing
- **Network tab friendly**: Works safely even with DevTools open
- **Configurable settings**: Adjust max connections, delay ranges
- **Real-time status**: See progress and remaining connections
- **Easy stop**: Stop automation instantly at any time

## 📦 Installation

### Step 1: Prepare Icon Files

The extension requires icon files. Create three PNG icons:
- `icon16.png` (16x16 pixels)
- `icon48.png` (48x48 pixels)
- `icon128.png` (128x128 pixels)

You can use any LinkedIn-themed icons or create simple placeholder icons. For quick testing, you can create simple colored squares.

**Quick Icon Creation (if needed):**
1. Create a 128x128 PNG image with a blue background (#0077b5) and white text/icon
2. Resize to create the smaller versions
3. Or use an online tool to generate all sizes

### Step 2: Load Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right)
3. Click **Load unpacked**
4. Select the `linkedin_ex` folder (this directory)
5. The extension should now appear in your extensions list

### Step 3: Pin the Extension (Optional)

1. Click the puzzle piece icon in Chrome toolbar
2. Find "LinkedIn Human Connect"
3. Click the pin icon to keep it visible

## 🎯 Usage

### Before Starting

1. **Log into LinkedIn** manually (extension does NOT handle login)
2. **Open Chrome DevTools** → **Network tab** (optional but recommended for monitoring)
3. Navigate to a LinkedIn people page:
   - Search results: `/search/results/people`
   - "People you may know" section
   - Any page with visible **Connect** buttons

### Starting Automation

1. Click the extension icon to open the popup
2. Configure settings (optional):
   - **Max Connections**: Maximum connections per run (default: 8)
   - **Min Delay**: Minimum delay between connections in seconds (default: 6)
   - **Max Delay**: Maximum delay between connections in seconds (default: 14)
3. Click **▶️ Start**
4. Watch the status indicator and connection count

### During Automation

- Status will show: **Running**, **Cooling down**, etc.
- Connection count updates in real-time
- Extension will:
  - Scroll naturally
  - Hover over buttons
  - Add hesitation delays
  - Take longer breaks every 3-5 connections

### Stopping Automation

- Click **⏹ Stop** at any time
- Automation stops immediately
- Current count is preserved

## ⚙️ Settings

Settings are automatically saved and persist between sessions:

- **Max Connections per Run**: How many connection requests to send (1-50)
- **Min Delay (seconds)**: Shortest wait time between connections (1-30)
- **Max Delay (seconds)**: Longest wait time between connections (1-60)

**Recommended Settings for Safety:**
- Max Connections: 8-15 per session
- Min Delay: 6-8 seconds
- Max Delay: 12-20 seconds

## 🔍 How It Works

The extension simulates human behavior through:

1. **Randomized Delays**: Never uses fixed timing
2. **Natural Scrolling**: Occasional scroll-up (humans scroll back sometimes)
3. **Hesitation Pauses**: Waits before clicking (humans hesitate)
4. **Micro-movements**: Small scroll adjustments
5. **Longer Breaks**: Takes 20-40 second breaks every 3-5 connections
6. **Mouse Events**: Triggers hover events before clicks

## 🛡️ Safety Features

- **DOM Re-validation**: Checks button state before every click
- **Error Handling**: Gracefully handles missing buttons, modals, etc.
- **Stop Safety**: Immediate termination when stop is clicked
- **Visibility Checks**: Only interacts with visible buttons
- **State Filtering**: Skips already connected/pending profiles

## 🐛 Troubleshooting

### Extension doesn't start

- Make sure you're on a LinkedIn page (`linkedin.com`)
- Refresh the LinkedIn page
- Check browser console for errors (F12)

### No Connect buttons found

- Make sure you're on a page with Connect buttons (search results, recommendations)
- Scroll down to load more profiles
- Some profiles may already be connected or pending

### Modal doesn't close

- Extension tries multiple strategies to handle modals
- If it fails, you may need to manually close it
- The connection may still have been sent

### Status not updating

- Popup status updates may lag if popup is closed
- Open popup again to see current status
- Check browser console for logs (prefixed with `[LinkedIn Human Connect]`)

## 📁 File Structure

```
linkedin_ex/
├── manifest.json          # Extension manifest (Manifest V3)
├── popup.html            # Popup UI HTML
├── popup.css             # Popup styling
├── popup.js              # Popup logic & communication
├── content.js            # Main automation script (runs on LinkedIn pages)
├── background.js         # Background service worker
├── utils/
│   ├── delay.js         # Delay utilities (for future use)
│   ├── scroll.js        # Scroll utilities (for future use)
│   └── random.js        # Random utilities (for future use)
├── icon16.png           # Extension icon (16x16) - YOU NEED TO CREATE THIS
├── icon48.png           # Extension icon (48x48) - YOU NEED TO CREATE THIS
├── icon128.png          # Extension icon (128x128) - YOU NEED TO CREATE THIS
└── README.md            # This file
```

## 🔮 Future Enhancements

The code is structured to support:
- Personalized connection notes
- Daily connection limits
- Smart profile filtering/skipping
- Time-based scheduling
- Connection history tracking

## ⚖️ Legal & Ethical Considerations

- **Respect LinkedIn's Terms of Service**
- **Use responsibly** - Don't spam or abuse
- **Monitor your activity** - Check connection requests regularly
- **Rate limiting** - Keep delays reasonable (6-20 seconds recommended)
- **Personal use** - This is for individual use, not for mass automation

## 🐛 Known Limitations

- LinkedIn's DOM structure changes frequently - selectors may need updates
- Some LinkedIn features (like "People you may know") may have different button structures
- Modal handling may vary based on LinkedIn's UI updates
- Extension works on visible buttons only (won't interact with lazy-loaded content until scrolled)

## 📝 Development Notes

- Uses **Manifest V3** (latest Chrome extension standard)
- Utilities are inlined in `content.js` for Manifest V3 compatibility
- All delays are randomized for human-like behavior
- Logs all actions to console (prefixed with `[LinkedIn Human Connect]`)

## 🤝 Contributing

This is a personal project, but suggestions and improvements are welcome. If LinkedIn changes their DOM structure, the `findConnectButtons()` function in `content.js` may need updates.

## 📄 License

Use at your own risk. Educational purposes only.

---

**Remember**: This extension is designed to be **slow and human-like**, not fast. If you want speed, this isn't the right tool. If you want believable, realistic automation that respects LinkedIn's patterns, you're in the right place.

