import express from 'express';
import { createServer } from 'http';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import * as dotenv from 'dotenv';
import { WebSocketServer } from 'ws';
import { GoogleGenAI, ThinkingLevel, Modality, LiveServerMessage, GenerateContentResponse } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const PORT = 3000;

app.use(express.json({ limit: '50mb' }));

function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured. Please check Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const HOTEL_SYSTEM_CONTEXT = `You are the official AI Concierge & Local Sonbhadra Hospitality Assistant for Hotel Shri Ram International.
Verified Property Facts (NEVER invent rates, star classifications, or use Varanasi hotel details):
- Name: Hotel Shri Ram International (Hotel Sriram International)
- Location: Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh – 231225, India.
- Coordinates: Latitude 24.2076875, Longitude 82.7676875.
- Nearby Landmarks: ~1 km from Anpara Railway Station, close to Sri Durasini Mata Mandir, Anpara Thermal Power Station (UPRVUNL / Lanco Anpara), NCL coal projects, and Renukoot / Singrauli industrial corridor.
- Verified Contacts: Mobile / WhatsApp +91 95986 14567, Landline 05446-274049.
- Verified Amenities: Air-conditioned rooms, room heaters, television, attached bathroom with hot/cold water, on-site multicuisine dining, ground-floor bar/lounge, on-site parking, and banquet/event space.
- Reservations Policy: All room tariffs and live availability are confirmed directly by the front desk via WhatsApp Click-to-Chat (+91 95986 14567).`;

// 1. Fast / Deep Thinking / Search Grounded / Maps Grounded Text Concierge
app.post('/api/gemini/concierge', async (req, res) => {
  try {
    const { prompt, mode, lat, lng } = req.body as {
      prompt: string;
      mode?: 'fast' | 'thinking' | 'search' | 'maps';
      lat?: number;
      lng?: number;
    };

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ error: 'Prompt is required.' });
    }

    const ai = getAiClient();

    if (mode === 'thinking') {
      // Deep reasoning with gemini-4-carbon and ThinkingLevel.HIGH (no maxOutputTokens)
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-4-carbon',
        contents: `${HOTEL_SYSTEM_CONTEXT}\n\nGuest Request: ${prompt}`,
        config: {
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.HIGH,
          },
        },
      });
      return res.json({
        text: response.text ?? '',
        model: 'gemini-4-carbon (ThinkingLevel.HIGH)',
        groundingChunks: [],
      });
    }

    if (mode === 'maps') {
      // Maps Grounding with gemini-4-hydrogen (do not set responseMimeType or responseSchema)
      const latitude = typeof lat === 'number' ? lat : 24.2076875;
      const longitude = typeof lng === 'number' ? lng : 82.7676875;
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `${HOTEL_SYSTEM_CONTEXT}\n\nLocation / Geography Query near Anpara (24.2076875, 82.7676875): ${prompt}`,
        config: {
          tools: [{ googleMaps: {} }],
          toolConfig: {
            retrievalConfig: {
              latLng: {
                latitude,
                longitude,
              },
            },
          },
        },
      });
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      return res.json({
        text: response.text ?? '',
        model: 'gemini-4-hydrogen (Google Maps Grounding)',
        groundingChunks: chunks,
      });
    }

    if (mode === 'search') {
      // Google Search Grounding with gemini-4-hydrogen
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `${HOTEL_SYSTEM_CONTEXT}\n\nSearch Query: ${prompt}`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      return res.json({
        text: response.text ?? '',
        model: 'gemini-4-hydrogen (Google Search Grounding)',
        groundingChunks: chunks,
      });
    }

    // Default: Low-latency fast response with gemini-3.1-flash-lite
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents: `${HOTEL_SYSTEM_CONTEXT}\n\nGuest Question: ${prompt}`,
    });
    return res.json({
      text: response.text ?? '',
      model: 'gemini-3.1-flash-lite (Low-Latency)',
      groundingChunks: [],
    });
  } catch (error: any) {
    console.error('Concierge API error:', error);
    return res.status(500).json({
      error: error?.message || 'Failed to generate concierge response. Please check your GEMINI_API_KEY in Settings > Secrets.',
    });
  }
});

// 2. Audio Transcription using gemini-3.5-transcribe
app.post('/api/gemini/transcribe', async (req, res) => {
  try {
    const { audioBase64, mimeType } = req.body as { audioBase64: string; mimeType?: string };
    if (!audioBase64) {
      return res.status(400).json({ error: 'Audio data is required.' });
    }
    const ai = getAiClient();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3.5-transcribe',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType || 'audio/webm',
              data: audioBase64,
            },
          },
          {
            text: 'Transcribe this audio recording accurately.',
          },
        ],
      },
    });
    return res.json({
      transcript: response.text ?? '',
      model: 'gemini-3.5-transcribe',
    });
  } catch (error: any) {
    console.error('Transcription error:', error);
    return res.status(500).json({
      error: error?.message || 'Audio transcription failed.',
    });
  }
});

// 3. Text-to-Speech using gemini-3.8-flash-tts
app.post('/api/gemini/tts', async (req, res) => {
  try {
    const { text } = req.body as { text: string };
    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Text is required for TTS.' });
    }
    const ai = getAiClient();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3.8-flash-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: text.slice(0, 1200),
              speechMetadata: {
                style: 'Warm, welcoming Indian hospitality concierge',
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      throw new Error('No audio returned from gemini-3.8-flash-tts');
    }
    return res.json({
      audioDataUrl: `data:audio/wav;base64,${base64Audio}`,
      model: 'gemini-3.8-flash-tts',
    });
  } catch (error: any) {
    console.error('TTS error:', error);
    return res.status(500).json({
      error: error?.message || 'Text-to-speech generation failed.',
    });
  }
});

// 4. Analyze Image or Video Content using gemini-4-neon
app.post('/api/gemini/analyze-media', async (req, res) => {
  try {
    const { mediaBase64, mimeType, prompt } = req.body as {
      mediaBase64: string;
      mimeType: string;
      prompt?: string;
    };
    if (!mediaBase64 || !mimeType) {
      return res.status(400).json({ error: 'Media file and mimeType are required.' });
    }
    const ai = getAiClient();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-4-neon',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType,
              data: mediaBase64,
            },
          },
          {
            text:
              prompt ||
              'Analyze this photo or video for a guest staying at Hotel Shri Ram International in Anpara, Sonbhadra. Identify key details, landmarks, travel documents, or hospitality information.',
          },
        ],
      },
    });
    return res.json({
      analysis: response.text ?? '',
      model: 'gemini-4-neon',
    });
  } catch (error: any) {
    console.error('Media analysis error:', error);
    return res.status(500).json({
      error: error?.message || 'Media analysis with gemini-4-neon failed.',
    });
  }
});

// 5. Image Generation & Editing (gemini-nano-banana-2.1 and gemini-3-pro-image-preview)
app.post('/api/gemini/generate-image', async (req, res) => {
  try {
    const {
      prompt,
      aspectRatio = '16:9',
      imageSize = '1K',
      modelChoice = 'gemini-nano-banana-2.1',
      referenceImageBase64,
      referenceMimeType,
    } = req.body as {
      prompt: string;
      aspectRatio?: string;
      imageSize?: '1K' | '2K' | '4K';
      modelChoice?: 'gemini-nano-banana-2.1' | 'gemini-3-pro-image-preview';
      referenceImageBase64?: string;
      referenceMimeType?: string;
    };

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ error: 'Image prompt is required.' });
    }

    const ai = getAiClient();
    const selectedModel =
      modelChoice === 'gemini-3-pro-image-preview'
        ? 'gemini-3-pro-image-preview'
        : 'gemini-nano-banana-2.1';

    const parts: any[] = [];
    if (referenceImageBase64 && referenceMimeType) {
      parts.push({
        inlineData: {
          data: referenceImageBase64,
          mimeType: referenceMimeType,
        },
      });
    }
    parts.push({ text: prompt });

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: selectedModel,
      contents: { parts },
      config: {
        imageConfig: {
          aspectRatio,
          imageSize,
        },
      },
    });

    let imageUrl = '';
    let captionText = '';
    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData?.data) {
        const mime = part.inlineData.mimeType ?? 'image/png';
        imageUrl = `data:${mime};base64,${part.inlineData.data}`;
      } else if (part.text) {
        captionText += part.text;
      }
    }

    if (!imageUrl) {
      throw new Error('Model did not return an image part.');
    }

    return res.json({
      imageUrl,
      captionText,
      model: selectedModel,
      aspectRatio,
      imageSize,
    });
  } catch (error: any) {
    console.error('Image generation error:', error);
    return res.status(500).json({
      error: error?.message || 'Image generation failed.',
    });
  }
});

// 6. Video Generation & Image Animation via Interactions API (gemini-omni-1.2-flash)
app.post('/api/gemini/generate-video', async (req, res) => {
  try {
    const {
      prompt,
      aspectRatio = '16:9',
      imageBase64,
      imageMimeType,
    } = req.body as {
      prompt: string;
      aspectRatio?: '16:9' | '9:16';
      imageBase64?: string;
      imageMimeType?: string;
    };

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ error: 'Video prompt is required.' });
    }

    const ai = getAiClient();
    const validRatio = aspectRatio === '9:16' ? '9:16' : '16:9';

    const inputPayload: any =
      imageBase64 && imageMimeType
        ? [
            {
              type: 'image',
              mime_type: imageMimeType,
              data: imageBase64,
            },
            {
              type: 'text',
              text: prompt,
            },
          ]
        : prompt;

    const interaction = await ai.interactions.create(
      {
        model: 'gemini-omni-1.2-flash',
        input: inputPayload,
        background: false,
        store: false,
        stream: false,
        response_format: {
          type: 'video',
          aspect_ratio: validRatio,
          duration: '5s',
          resolution: '720p',
        },
      },
      { timeout: 300000 }
    );

    const videoPart = interaction.output_video;
    if (!videoPart || (!videoPart.data && !videoPart.uri)) {
      throw new Error('No video returned from gemini-omni-1.2-flash interaction.');
    }

    const mime = videoPart.mime_type || 'video/mp4';
    const videoUrl = videoPart.data
      ? `data:${mime};base64,${videoPart.data}`
      : videoPart.uri;

    return res.json({
      videoUrl,
      model: 'gemini-omni-1.2-flash',
      aspectRatio: validRatio,
    });
  } catch (error: any) {
    console.error('Video generation error:', error);
    return res.status(500).json({
      error: error?.message || 'Video generation with gemini-omni-1.2-flash failed.',
    });
  }
});

// 7. WebSocket Live Voice Concierge using gemini-3.8-live
const wss = new WebSocketServer({ server: httpServer, path: '/api/live' });

wss.on('connection', async (clientWs) => {
  let sessionPromise: Promise<any> | null = null;
  try {
    const ai = getAiClient();
    sessionPromise = ai.live.connect({
      model: 'gemini-3.8-live',
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
        },
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        systemInstruction: HOTEL_SYSTEM_CONTEXT,
      },
      callbacks: {
        onmessage: (message: LiveServerMessage) => {
          const content = message.serverContent;
          if (content?.inputTranscription?.text) {
            clientWs.send(
              JSON.stringify({ inputTranscript: content.inputTranscription.text })
            );
          }
          if (content?.outputTranscription?.text) {
            clientWs.send(
              JSON.stringify({ outputTranscript: content.outputTranscription.text })
            );
          }
          for (const part of content?.modelTurn?.parts ?? []) {
            if (part.inlineData?.data) {
              clientWs.send(JSON.stringify({ audio: part.inlineData.data }));
            }
          }
          if (content?.interrupted) {
            clientWs.send(JSON.stringify({ interrupted: true }));
          }
        },
        onerror: (err: any) => {
          clientWs.send(
            JSON.stringify({ error: err?.message || 'Live API connection error.' })
          );
        },
      },
    });

    await sessionPromise;
    clientWs.send(JSON.stringify({ status: 'connected' }));
  } catch (err: any) {
    clientWs.send(
      JSON.stringify({
        error:
          err?.message ||
          'Unable to start Live API session. Verify GEMINI_API_KEY in Settings > Secrets.',
      })
    );
    clientWs.close();
    return;
  }

  clientWs.on('message', (raw) => {
    try {
      const msg = JSON.parse(raw.toString());
      if (msg.audio && sessionPromise) {
        sessionPromise.then((session) => {
          session.sendRealtimeInput({
            audio: { data: msg.audio, mimeType: 'audio/pcm;rate=16000' },
          });
        });
      }
    } catch (e) {
      console.error('Error forwarding live audio chunk:', e);
    }
  });

  clientWs.on('close', () => {
    if (sessionPromise) {
      sessionPromise
        .then((session) => session.close())
        .catch(() => {});
    }
  });
});

async function startServer() {
  const isProd =
    process.env.NODE_ENV === 'production' ||
    (fs.existsSync(path.resolve(__dirname, 'dist/index.html')) &&
      !process.env.VITE_DEV_SERVER);

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Hotel Shri Ram International server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
