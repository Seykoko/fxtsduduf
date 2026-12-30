import { TextToSpeechClient } from '@google-cloud/text-to-speech';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const args = Object.fromEntries(process.argv.slice(2).map((v, i, a) => {
  if (!v.startsWith('--')) return [];
  return [v.slice(2), a[i + 1]?.startsWith('--') || !a[i + 1] ? true : a[i + 1]];
}).filter(Boolean));

const inputPath = resolve(String(args.input || process.env.TTS_INPUT || 'script.txt'));
const outputPath = resolve(String(args.output || process.env.TTS_OUTPUT || '../engine/public/voiceover.mp3'));
const languageCode = String(args.language || process.env.TTS_LANGUAGE || 'en-US');
const voiceName = String(args.voice || process.env.TTS_VOICE || 'en-US-Neural2-F');
const speakingRate = Number(args.rate || process.env.TTS_SPEAKING_RATE || 1.0);

if (!process.env.GOOGLE_APPLICATION_CREDENTIALS && !process.env.GOOGLE_CLOUD_PROJECT) {
  console.error('Google Cloud ADC credentials are missing. Set GOOGLE_APPLICATION_CREDENTIALS or configure ADC.');
  process.exit(1);
}
if (!Number.isFinite(speakingRate) || speakingRate < 0.25 || speakingRate > 4) {
  throw new Error('TTS speaking rate must be between 0.25 and 4.0.');
}

const text = (await readFile(inputPath, 'utf8')).trim();
if (!text) throw new Error(`Input script is empty: ${inputPath}`);
if (Buffer.byteLength(text, 'utf8') > 5000) {
  throw new Error('This starter script exceeds 5,000 bytes. Split it into smaller synthesis requests.');
}

const client = new TextToSpeechClient();
const [response] = await client.synthesizeSpeech({
  input: { text },
  voice: { languageCode, name: voiceName },
  audioConfig: {
    audioEncoding: 'MP3',
    speakingRate,
    pitch: 0,
    effectsProfileId: ['large-home-entertainment-class-device']
  }
});

if (!response.audioContent) throw new Error('Google TTS returned no audio content.');
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, response.audioContent);
console.log(`Voice-over saved: ${outputPath}`);
console.log(`Voice: ${voiceName}; language: ${languageCode}; rate: ${speakingRate}`);
