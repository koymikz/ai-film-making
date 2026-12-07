# Framecraft — AI Filmmaking Studio

A responsive React + Vite starter for an AI filmmaking reference and prompt-building app.

## Features
- Browse and search filmmaking techniques by category
- Read descriptions, use cases, and cinematic examples
- Select a technique and carry it into the prompt builder
- Compose a prompt from a scene, mood, visual style, and extra direction
- Copy the generated prompt to the clipboard
- Responsive dark cinematic interface

## Run locally
1. Install Node.js (18 or newer).
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Deploy to GitHub Pages / Vercel / Netlify
This is a standard Vite app. Build it with `npm run build`; the production files are written to `dist/`.

## Important note
The current prompt builder composes text locally. It does **not** call an AI model or generate images/video yet. To add real AI generation, connect a backend/API route and keep provider API keys on the server—not in frontend code.

## Project structure
- `src/App.jsx` — app UI, technique data, search, selection, prompt composer
- `src/styles.css` — visual styling and responsive layout
- `src/main.jsx` — React entry point
- `index.html` — app HTML shell
