# Shipment — Google Cloud Text-to-Speech

This folder adds a Google Cloud TTS voice-over pipeline to the supplied Remotion + Three.js story engine.

## What it does
1. Reads `script.txt`.
2. Calls Google Cloud Text-to-Speech from Node.js using Application Default Credentials.
3. Writes MP3 audio to `../engine/public/voiceover.mp3`.
4. The Remotion film loads that audio through `staticFile()`.

## One-time Google Cloud setup
- Select a Google Cloud project and enable **Cloud Text-to-Speech API**.
- Ensure billing is enabled for the project.
- Grant the runtime identity permission to call the API (least privilege).
- Locally, configure ADC with `gcloud auth application-default login`.
- For GitHub Actions, add a repository secret named `GCP_TTS_CREDENTIALS` containing the service-account JSON. Never commit the key JSON.

## Run locally (from this folder)
```bash
npm install
npm run tts
```

Optional:
```bash
node scripts/generate-voice.mjs --input script.txt --output ../engine/public/voiceover.mp3 --language en-US --voice en-US-Neural2-F --rate 1
```

The narration is English to match the supplied film. Choose another supported language and voice with `TTS_LANGUAGE` and `TTS_VOICE`.

## Remotion
The supplied engine's `film.js` is configured with `audio: 'voiceover.mp3'`. Its existing `Film.jsx` already plays `film.audio` with `staticFile()`; no renderer rewrite is required.

Run from `../engine` after voice generation:
```bash
npm ci
npm run check
npm run render
```

## GitHub Actions
Run **Shipment - Google TTS** from Actions → Run workflow. It generates an MP3 artifact. Add `GCP_TTS_CREDENTIALS` first.

Google Cloud TTS needs an enabled API, valid credentials, and billing. This package does not include credentials or a generated MP3.
