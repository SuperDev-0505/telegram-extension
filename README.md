# Telegram Disappearing Photo Chrome Extension

A Chrome extension that enables programmatically sending disappearing photos on Telegram Web (web.telegram.org/a). While Telegram mobile apps support disappearing photos, the web interface doesn't expose this feature in the UI. This extension bridges that gap by allowing you to send disappearing photos directly from your browser.

## What It's For

This extension allows you to:
- **Send disappearing photos** on Telegram Web that automatically disappear after being viewed
- **Programmatically send photos** without manually interacting with Telegram's UI
- **Use a simple interface** via the extension popup to select and send photos

## How It Works

The extension works by:

1. **Injecting a script** into Telegram Web pages that intercepts the photo upload flow
2. **Simulating user interactions** to access Telegram's hidden disappearing photo feature:
   - Detects when a photo is pasted into the chat input
   - Waits for Telegram's media preview modal to appear
   - Finds and clicks the spoiler/disappearing icon button in the modal
   - Clicks the send button to complete the upload
3. **Using Chrome Extension APIs** to:
   - Communicate between the popup UI and the injected script
   - Handle file selection and data transfer
   - Manage extension state and permissions

### Architecture

- **`popup.html/js`**: User interface for selecting photos and triggering sends
- **`content.js`**: Content script that bridges the popup and injected script
- **`injected.js`**: Script injected into Telegram's page context that performs the actual photo sending
- **`background.js`**: Service worker that manages extension state and enables/disables the extension icon based on the current tab

## How to Run

### Installation

1. **Download or clone** this repository to your local machine

2. **Open Chrome** and navigate to `chrome://extensions/`

3. **Enable Developer Mode** by toggling the switch in the top-right corner

4. **Click "Load unpacked"** and select the folder containing this extension

5. The extension should now appear in your extensions list and toolbar

### Usage

1. **Navigate to Telegram Web**: Open `https://web.telegram.org/a` in a new tab (make sure you're on version A, not K)

2. **Log in** to your Telegram account if you haven't already

3. **Open a chat** where you want to send a disappearing photo

4. **Click the extension icon** in your Chrome toolbar to open the popup

5. **Select a photo** by clicking the file input area or using the "Click to select an image" button

6. **Click "Send Disappearing Photo"** to send the photo

7. The photo will be sent as a disappearing photo that the recipient can view once before it disappears

### Requirements

- **Chrome browser** (or Chromium-based browser like Edge, Brave, etc.)
- **Telegram Web account** - you must be logged into `web.telegram.org/a`
- **Active chat** - you must have a chat open before sending

### Troubleshooting

- **Extension icon is disabled**: Make sure you're on `web.telegram.org/a` (not `/k` or other versions)
- **"Open a chat first" error**: Navigate to an actual chat conversation before sending
- **"Modal not found" error**: Wait a moment and try again, or refresh the Telegram page
- **Photo not sending**: Ensure you have an active internet connection and the chat is loaded

## Technical Details

### Permissions

- `tabs`: To detect and interact with Telegram Web tabs
- `https://web.telegram.org/*`: To inject scripts into Telegram Web pages

### File Structure

```
├── manifest.json          # Extension configuration
├── popup.html             # Extension popup UI
├── popup.js               # Popup logic and file handling
├── content.js             # Content script bridge
├── injected.js            # Main logic injected into Telegram
├── background.js          # Service worker for extension management
└── icons/                 # Extension icons
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

### Browser Compatibility

- Chrome 88+ (Manifest V3)
- Edge 88+
- Other Chromium-based browsers with Manifest V3 support

---

## Original Challenge Information

This extension was created as part of a take-home coding challenge. The challenge requirements were:

1. Solution must be fully contained in a chrome extension (no external servers)
2. No bundling of Telegram source files or external libraries
3. Must work on `web.telegram.org/a` (version A)
4. Must send **photos** only (not videos, gifs, or other file types)
5. Must send photos **programmatically** (not requiring manual UI interaction)

---

## License

This project is provided as-is for the take-home challenge submission.
