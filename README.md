Synchronized Text Highlighting with Text-to-Speech (TTS):

Project Overview:

This project is a React-based frontend application that synchronizes Text-to-Speech (TTS)
audio playback with real-time text highlighting. As the text is spoken aloud, the
corresponding word or sentence is highlighted in the user interface.

The application is designed to improve content comprehension for users with low literacy
or visual impairments and is suitable for rural knowledge dissemination platforms such as
Vikaspedia.

 Features:

- Text-to-Speech using browser-native Web Speech API
- Real-time synchronized text highlighting
- Play, Pause, Resume, and Stop controls
- Adjustable speech rate
- Multiple Indian language support
- Clean and responsive UI using Material UI (MUI)


Supported Languages:

(Subject to browser voice availability)

- English (en-IN)
- Hindi (hi-IN)
- Tamil (ta-IN)
- Telugu (te-IN)
- Gujarati (gu-IN)
- Marathi (mr-IN)

If a selected language voice (such as Telugu, Gujarati or Marathi) is not available in
the browser, the application gracefully falls back to an available English voice to
ensure uninterrupted Text-to-Speech playback.


English uses native `onboundary` word events for accurate highlighting.  
Indian languages use timing-based word highlighting due to Web Speech API limitations.

 Technology Stack:

- React (Hooks-based)
- Material UI (MUI)
- Web Speech API

Setups: 
 
 Setup and Installations:

1. Install Node.js
Download LTS version: https://nodejs.org
Install Node.js.

Check installation:
node -v
npm -v

2. Install VS Code
open your project folder in VS Code.
Optional extensions:

ES7+ React/Redux/React-Native snippets
Prettier
Material UI Snippets

3. Clone the Project
Make sure Git is installed:
git --version
Clone repository:
git clone <your-github-repo-url>
cd tts-text-highlighter

4. Install Dependencies
npm install

5. Run the Project
npm start

Opens in browser: http://localhost:3000

Test TTS playback and text highlighting.

Browser Compatibility:

The application has been tested on the following browser
- Google Chrome 
- Microsoft Edges
- Opera 
- Mozilla Firefox (limited Web Speech API support)
- Safari (macOS / iOS only)

Note: Safari is not supported on Windows.

 Known Limitations:

- Timing-based word highlighting is approximate 
- Voice availability depends on browser and operating system 
- Firefox has limited support for the Web Speech API
