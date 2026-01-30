# Running Interval Timer - Android Web App

A mobile-optimized web application for interval running with 1-minute running and 1-minute rest periods. Features voice announcements and a countdown timer, designed specifically for Android phones.

## Features

- ⏱️ 1-minute running intervals
- 🛑 1-minute rest periods
- 🔁 Continuous loop until manually stopped
- 🔊 Voice announcements for phase transitions
- 📱 Android-optimized design
- 🎧 Works with headphones while listening to music
- 📲 Can be added to home screen as a shortcut

## How to Use

1. Open the app URL on your Android phone
2. Tap "Start" to begin the timer
3. Listen for voice announcements:
   - "Start running" - when running phase begins
   - "Start rest" - when rest phase begins
   - Countdown at 10, 5, 3, 2, 1 seconds remaining
4. Use "Pause" to pause the timer
5. Use "Reset" to stop and reset the timer

## Deployment Options

### Option 1: Netlify (Recommended - Easiest)

1. Go to [netlify.com](https://www.netlify.com) and sign up (free)
2. Drag and drop the entire project folder onto the Netlify dashboard
3. Your app will be deployed instantly with a URL like: `https://your-app-name.netlify.app`
4. Copy this URL and share it via WhatsApp

### Option 2: GitHub Pages

1. Create a new repository on GitHub
2. Upload all files to the repository
3. Go to Settings → Pages
4. Select the main branch as source
5. Your app will be available at: `https://your-username.github.io/repository-name`
6. Copy this URL and share it via WhatsApp

### Option 3: Vercel

1. Go to [vercel.com](https://vercel.com) and sign up (free)
2. Install Vercel CLI: `npm i -g vercel`
3. Run `vercel` in the project directory
4. Follow the prompts
5. Your app will be available at: `https://your-app-name.vercel.app`
6. Copy this URL and share it via WhatsApp

### Option 4: Any Web Server

Simply upload all files to any web hosting service. The app works as a static website with no backend required.

## Sharing via WhatsApp

1. After deployment, copy the URL of your app
2. Open WhatsApp on your phone
3. Send the URL to yourself or anyone who needs it
4. Click the URL from WhatsApp - it will open directly in your browser
5. The app works immediately, no installation needed!

## Adding to Android Home Screen

### Chrome Browser:

1. Open the app in Chrome
2. Tap the menu (three dots) in the top right
3. Select "Add to Home screen" or "Install app"
4. Confirm by tapping "Add" or "Install"
5. The app icon will appear on your home screen

### Other Android Browsers:

1. Open the app in your browser
2. Tap the menu button
3. Look for "Add to Home screen" option
4. Confirm the action
5. The app icon will appear on your home screen

Once added, you can open the app like a native app directly from your home screen!

## Technical Details

- **Technology**: Pure HTML, CSS, and JavaScript
- **Voice**: Web Speech API (SpeechSynthesis)
- **Platform**: Android (Chrome and Chromium-based browsers)
- **No Backend**: Fully client-side, works offline after first load
- **PWA Support**: Includes manifest.json for home screen installation

## Browser Compatibility

- ✅ Android Chrome (recommended)
- ✅ Android Samsung Internet
- ✅ Android Firefox
- ✅ Other Chromium-based Android browsers

## Notes

- Voice announcements require user interaction to start (tap "Start" button)
- The app uses the browser's built-in text-to-speech
- Make sure your phone volume is up to hear announcements
- The timer continues running as long as the browser tab is active
- Works best when phone screen is on during runs

## Privacy

This app runs entirely in your browser. No data is collected, stored, or transmitted. Everything happens locally on your device.
