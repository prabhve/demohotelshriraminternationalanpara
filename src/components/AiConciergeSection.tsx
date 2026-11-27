import React, { useState, useRef, useEffect } from 'react';
import {
  Compass,
  Mic,
  Square,
  Volume2,
  Upload,
  Sparkles,
  Radio,
  MapPin,
  Globe,
  ExternalLink,
  Loader2,
  Image as ImageIcon,
  Film,
  Brain,
  Zap,
} from 'lucide-react';

interface GroundingChunk {
  web?: { uri?: string; title?: string };
  maps?: {
    uri?: string;
    title?: string;
    placeAnswerSources?: {
      reviewSnippets?: { content?: string; uri?: string }[];
    };
  };
}

export const AiConciergeSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'concierge' | 'media-analyzer' | 'creative-studio' | 'live-voice'
  >('concierge');

  // 1. Text / Grounding / High Thinking Concierge State
  const [conciergePrompt, setConciergePrompt] = useState<string>(
    'What are the best travel routes from Anpara Railway Station to Hotel Shri Ram International at Auri More, and nearby places to visit in Sonbhadra?'
  );
  const [conciergeMode, setConciergeMode] = useState<
    'fast' | 'thinking' | 'maps' | 'search'
  >('maps');
  const [conciergeLoading, setConciergeLoading] = useState<boolean>(false);
  const [conciergeReply, setConciergeReply] = useState<string>('');
  const [conciergeModelUsed, setConciergeModelUsed] = useState<string>('');
  const [groundingChunks, setGroundingChunks] = useState<GroundingChunk[]>([]);
  const [conciergeError, setConciergeError] = useState<string>('');

  // Audio Transcription (`gemini-3.5-transcribe`) & TTS (`gemini-3.8-flash-tts`)
  const [isRecordingMic, setIsRecordingMic] = useState<boolean>(false);
  const [transcribing, setTranscribing] = useState<boolean>(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const [ttsLoading, setTtsLoading] = useState<boolean>(false);
  const [ttsAudioUrl, setTtsAudioUrl] = useState<string>('');

  // 2. Media Analyzer (`gemini-4-neon` Image & Video Understanding)
  const [mediaFileName, setMediaFileName] = useState<string>('');
  const [mediaBase64, setMediaBase64] = useState<string>('');
  const [mediaMimeType, setMediaMimeType] = useState<string>('');
  const [mediaPrompt, setMediaPrompt] = useState<string>(
    'Analyze this photo or video for a traveller visiting Anpara, Sonbhadra. Summarize key landmarks, timetable details, or hospitality features.'
  );
  const [mediaLoading, setMediaLoading] = useState<boolean>(false);
  const [mediaAnalysisResult, setMediaAnalysisResult] = useState<string>('');
  const [mediaError, setMediaError] = useState<string>('');

  // 3. Creative Studio (Postcard Image Gen & Video Tour Gen)
  const [studioMode, setStudioMode] = useState<'image' | 'video'>('image');
  const [studioPrompt, setStudioPrompt] = useState<string>(
    'A serene golden-hour landscape illustration of the Sonbhadra hills and Rihand reservoir in Uttar Pradesh, warm hospitality aesthetic'
  );
  const [imageModelChoice, setImageModelChoice] = useState<
    'gemini-nano-banana-2.1' | 'gemini-3-pro-image-preview'
  >('gemini-nano-banana-2.1');
  const [imageAspectRatio, setImageAspectRatio] = useState<string>('16:9');
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [videoAspectRatio, setVideoAspectRatio] = useState<'16:9' | '9:16'>(
    '16:9'
  );
  const [studioRefImageBase64, setStudioRefImageBase64] = useState<string>('');
  const [studioRefImageMime, setStudioRefImageMime] = useState<string>('');
  const [studioRefImageName, setStudioRefImageName] = useState<string>('');
  const [studioLoading, setStudioLoading] = useState<boolean>(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string>('');
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string>('');
  const [studioError, setStudioError] = useState<string>('');

  // 4. Live Voice Concierge (`gemini-3.8-live`)
  const [liveConnected, setLiveConnected] = useState<boolean>(false);
  const [liveConnecting, setLiveConnecting] = useState<boolean>(false);
  const [liveError, setLiveError] = useState<string>('');
  const [liveInputTranscript, setLiveInputTranscript] = useState<string>('');
  const [liveOutputTranscript, setLiveOutputTranscript] = useState<string>('');
  const wsRef = useRef<WebSocket | null>(null);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const nextStartTimeRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      stopLiveSession();
    };
  }, []);

  const handleAskConcierge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!conciergePrompt.trim()) return;
    setConciergeLoading(true);
    setConciergeError('');
    setTtsAudioUrl('');

    try {
      const res = await fetch('/api/gemini/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: conciergePrompt,
          mode: conciergeMode,
          lat: 24.2076875,
          lng: 82.7676875,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Concierge request failed.');
      }
      setConciergeReply(data.text || '');
      setConciergeModelUsed(data.model || '');
      setGroundingChunks(data.groundingChunks || []);
    } catch (err: any) {
      setConciergeError(err?.message || 'Unable to reach AI Concierge.');
    } finally {
      setConciergeLoading(false);
    }
  };

  // Microphone recording for gemini-3.5-transcribe
  const handleToggleMicTranscribe = async () => {
    if (isRecordingMic) {
      mediaRecorderRef.current?.stop();
      setIsRecordingMic(false);
      return;
    }

    setConciergeError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) {
          recordedChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const audioBlob = new Blob(recordedChunksRef.current, {
          type: recorder.mimeType || 'audio/webm',
        });
        const reader = new FileReader();
        reader.onloadend = async () => {
          const base64Str = (reader.result as string).split(',')[1];
          if (!base64Str) return;
          setTranscribing(true);
          try {
            const res = await fetch('/api/gemini/transcribe', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                audioBase64: base64Str,
                mimeType: audioBlob.type || 'audio/webm',
              }),
            });
            const data = await res.json();
            if (!res.ok) {
              throw new Error(data.error || 'Transcription failed.');
            }
            if (data.transcript) {
              setConciergePrompt(data.transcript);
            }
          } catch (err: any) {
            setConciergeError(err?.message || 'Audio transcription failed.');
          } finally {
            setTranscribing(false);
          }
        };
        reader.readAsDataURL(audioBlob);
      };

      recorder.start();
      setIsRecordingMic(true);
    } catch (err: any) {
      setConciergeError(
        err?.message || 'Microphone permission denied or unavailable.'
      );
    }
  };

  // Text-to-Speech using gemini-3.8-flash-tts
  const handlePlayTts = async () => {
    const textToSpeak = conciergeReply || conciergePrompt;
    if (!textToSpeak.trim()) return;
    setTtsLoading(true);
    setConciergeError('');
    try {
      const res = await fetch('/api/gemini/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToSpeak }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'TTS failed.');
      }
      setTtsAudioUrl(data.audioDataUrl);
    } catch (err: any) {
      setConciergeError(err?.message || 'Failed to generate spoken audio.');
    } finally {
      setTtsLoading(false);
    }
  };

  // Upload Image or Video for gemini-4-neon analysis
  const handleMediaFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMediaFileName(file.name);
    setMediaMimeType(file.type || 'image/jpeg');
    const reader = new FileReader();
    reader.onloadend = () => {
      const b64 = (reader.result as string).split(',')[1] || '';
      setMediaBase64(b64);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyzeMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mediaBase64) {
      setMediaError('Please select a photo or video file first.');
      return;
    }
    setMediaLoading(true);
    setMediaError('');
    try {
      const res = await fetch('/api/gemini/analyze-media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mediaBase64,
          mimeType: mediaMimeType,
          prompt: mediaPrompt,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Media analysis failed.');
      }
      setMediaAnalysisResult(data.analysis || '');
    } catch (err: any) {
      setMediaError(err?.message || 'Unable to analyze uploaded media.');
    } finally {
      setMediaLoading(false);
    }
  };

  // Optional reference image upload for Image Editing or Image-to-Video Animation
  const handleStudioRefUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStudioRefImageName(file.name);
    setStudioRefImageMime(file.type || 'image/png');
    const reader = new FileReader();
    reader.onloadend = () => {
      const b64 = (reader.result as string).split(',')[1] || '';
      setStudioRefImageBase64(b64);
    };
    reader.readAsDataURL(file);
  };

  const handleRunCreativeStudio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studioPrompt.trim()) return;
    setStudioLoading(true);
    setStudioError('');

    try {
      if (studioMode === 'image') {
        setGeneratedImageUrl('');
        const res = await fetch('/api/gemini/generate-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: studioPrompt,
            aspectRatio: imageAspectRatio,
            imageSize,
            modelChoice: imageModelChoice,
            referenceImageBase64: studioRefImageBase64 || undefined,
            referenceMimeType: studioRefImageMime || undefined,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Image generation failed.');
        }
        setGeneratedImageUrl(data.imageUrl);
      } else {
        setGeneratedVideoUrl('');
        const res = await fetch('/api/gemini/generate-video', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: studioPrompt,
            aspectRatio: videoAspectRatio,
            imageBase64: studioRefImageBase64 || undefined,
            imageMimeType: studioRefImageMime || undefined,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Video generation failed.');
        }
        setGeneratedVideoUrl(data.videoUrl);
      }
    } catch (err: any) {
      setStudioError(err?.message || 'Creative generation failed.');
    } finally {
      setStudioLoading(false);
    }
  };

  // Live API Real-Time Voice Session (`gemini-3.8-live`)
  const float32ToBase64Pcm = (float32Array: Float32Array): string => {
    const int16 = new Int16Array(float32Array.length);
    for (let i = 0; i < float32Array.length; i++) {
      const s = Math.max(-1, Math.min(1, float32Array[i]));
      int16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    const bytes = new Uint8Array(int16.buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  const play24kHzPcmChunk = (ctx: AudioContext, base64Pcm: string) => {
    const binary = atob(base64Pcm);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const int16 = new Int16Array(bytes.buffer);
    const float32 = new Float32Array(int16.length);
    for (let i = 0; i < int16.length; i++) {
      float32[i] = int16[i] / 32768;
    }

    const audioBuffer = ctx.createBuffer(1, float32.length, 24000);
    audioBuffer.getChannelData(0).set(float32);

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);

    const now = ctx.currentTime;
    const startTime = Math.max(now, nextStartTimeRef.current);
    source.start(startTime);
    nextStartTimeRef.current = startTime + audioBuffer.duration;
  };

  const startLiveSession = async () => {
    setLiveError('');
    setLiveConnecting(true);
    setLiveInputTranscript('');
    setLiveOutputTranscript('');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;

      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      inputAudioCtxRef.current = inputCtx;
      outputAudioCtxRef.current = outputCtx;
      nextStartTimeRef.current = 0;

      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${proto}//${window.location.host}/api/live`);
      wsRef.current = ws;

      ws.onopen = () => {
        const source = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        source.connect(processor);
        processor.connect(inputCtx.destination);

        processor.onaudioprocess = (e) => {
          if (ws.readyState === WebSocket.OPEN) {
            const base64Audio = float32ToBase64Pcm(
              e.inputBuffer.getChannelData(0)
            );
            ws.send(JSON.stringify({ audio: base64Audio }));
          }
        };
      };

      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.status === 'connected') {
          setLiveConnected(true);
          setLiveConnecting(false);
        }
        if (msg.error) {
          setLiveError(msg.error);
          stopLiveSession();
        }
        if (msg.inputTranscript) {
          setLiveInputTranscript((prev) => prev + ' ' + msg.inputTranscript);
        }
        if (msg.outputTranscript) {
          setLiveOutputTranscript((prev) => prev + ' ' + msg.outputTranscript);
        }
        if (msg.audio && outputAudioCtxRef.current) {
          play24kHzPcmChunk(outputAudioCtxRef.current, msg.audio);
        }
        if (msg.interrupted) {
          nextStartTimeRef.current = 0;
        }
      };

      ws.onerror = () => {
        setLiveError('WebSocket connection error during Live Voice session.');
        stopLiveSession();
      };

      ws.onclose = () => {
        setLiveConnected(false);
        setLiveConnecting(false);
      };
    } catch (err: any) {
      setLiveError(
        err?.message || 'Microphone access is required for Live Voice Concierge.'
      );
      setLiveConnecting(false);
    }
  };

  const stopLiveSession = () => {
    wsRef.current?.close();
    wsRef.current = null;
    micStreamRef.current?.getTracks().forEach((t) => t.stop());
    micStreamRef.current = null;
    inputAudioCtxRef.current?.close().catch(() => {});
    outputAudioCtxRef.current?.close().catch(() => {});
    inputAudioCtxRef.current = null;
    outputAudioCtxRef.current = null;
    setLiveConnected(false);
    setLiveConnecting(false);
  };

  return (
    <section
      id="concierge"
      className="py-16 md:py-24 bg-[#FAF8F5] border-b border-[#E5E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#1B3B2B] mb-2">
              Sonbhadra & Anpara Digital Hospitality Desk
            </p>
            <h2
              className="text-3xl sm:text-4xl font-semibold text-[#1C2420]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Interactive Travel Concierge & Media Assistant
            </h2>
            <p className="text-sm text-[#4A5550] mt-2 leading-relaxed">
              Plan your trip to Auri More, Anpara with Google Maps & Search grounding, transcribe spoken voice notes, analyze travel photos or videos, or converse live with our voice concierge.
            </p>
          </div>

          {/* Interactive Segmented Tab Bar */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EAE4DC] rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('concierge')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'concierge'
                  ? 'bg-white text-[#1C2420] shadow-xs'
                  : 'text-[#4A5550] hover:text-[#1C2420]'
              }`}
            >
              1. Local Travel Concierge
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('media-analyzer')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'media-analyzer'
                  ? 'bg-white text-[#1C2420] shadow-xs'
                  : 'text-[#4A5550] hover:text-[#1C2420]'
              }`}
            >
              2. Photo & Video Analyzer
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('creative-studio')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'creative-studio'
                  ? 'bg-white text-[#1C2420] shadow-xs'
                  : 'text-[#4A5550] hover:text-[#1C2420]'
              }`}
            >
              3. Visual Postcard & Video Studio
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('live-voice')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'live-voice'
                  ? 'bg-white text-[#1C2420] shadow-xs'
                  : 'text-[#4A5550] hover:text-[#1C2420]'
              }`}
            >
              4. Live Voice Desk
            </button>
          </div>
        </div>

        {/* TAB 1: LOCAL TRAVEL CONCIERGE (Maps Grounding, Search Grounding, High Thinking, Low Latency, Audio Transcribe, TTS) */}
        {activeTab === 'concierge' && (
          <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E5E0D8]">
              <div>
                <h3 className="text-lg font-semibold text-[#1C2420]">
                  Ask About Anpara Connectivity, Landmarks & Itinerary Planning
                </h3>
                <p className="text-xs text-[#4A5550] mt-0.5">
                  Select a response mode below or dictate your question with your microphone.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 bg-[#FAF8F5] p-1 rounded-lg border border-[#E5E0D8]">
                <button
                  type="button"
                  onClick={() => setConciergeMode('maps')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    conciergeMode === 'maps'
                      ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                      : 'text-[#4A5550] hover:text-[#1C2420]'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Maps Grounding</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConciergeMode('search')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    conciergeMode === 'search'
                      ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                      : 'text-[#4A5550] hover:text-[#1C2420]'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Google Search</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConciergeMode('fast')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    conciergeMode === 'fast'
                      ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                      : 'text-[#4A5550] hover:text-[#1C2420]'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Low-Latency Fast</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConciergeMode('thinking')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    conciergeMode === 'thinking'
                      ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                      : 'text-[#4A5550] hover:text-[#1C2420]'
                  }`}
                >
                  <Brain className="w-3.5 h-3.5" />
                  <span>High Thinking Itinerary</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleAskConcierge} className="space-y-4">
              <div>
                <label
                  htmlFor="conciergePrompt"
                  className="block text-xs font-medium text-[#1C2420] mb-1.5"
                >
                  Your Question or Itinerary Request
                </label>
                <textarea
                  id="conciergePrompt"
                  rows={3}
                  value={conciergePrompt}
                  onChange={(e) => setConciergePrompt(e.target.value)}
                  placeholder="Ask about distances from Anpara Railway Station, nearby temples like Sri Durasini Mata Mandir, or a 3-day business trip schedule..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleMicTranscribe}
                    disabled={transcribing}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      isRecordingMic
                        ? 'bg-red-700 text-white border-red-700'
                        : 'bg-[#FAF8F5] text-[#1C2420] border-[#D5CFC4] hover:bg-[#F3EFEA]'
                    }`}
                  >
                    {isRecordingMic ? (
                      <>
                        <Square className="w-3.5 h-3.5" />
                        <span>Stop Recording & Transcribe</span>
                      </>
                    ) : (
                      <>
                        <Mic className="w-3.5 h-3.5 text-[#1B3B2B]" />
                        <span>
                          {transcribing
                            ? 'Transcribing Audio...'
                            : 'Dictate Question (Mic)'}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handlePlayTts}
                    disabled={ttsLoading}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-[#FAF8F5] hover:bg-[#F3EFEA] text-[#1C2420] border border-[#D5CFC4] rounded-lg transition-colors cursor-pointer"
                  >
                    {ttsLoading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-[#1B3B2B]" />
                    )}
                    <span>Read Aloud (TTS)</span>
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={conciergeLoading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  {conciergeLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Compass className="w-4 h-4 text-[#C5A059]" />
                  )}
                  <span>Ask Concierge</span>
                </button>
              </div>
            </form>

            {conciergeError && (
              <div className="mt-4 p-3.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900">
                {conciergeError}
              </div>
            )}

            {ttsAudioUrl && (
              <div className="mt-4 p-3.5 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#1C2420]">
                  Spoken Audio Guide (gemini-3.8-flash-tts):
                </span>
                <audio controls src={ttsAudioUrl} className="h-8" autoPlay />
              </div>
            )}

            {conciergeReply && (
              <div className="mt-6 p-5 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs text-[#4A5550] border-b border-[#E5E0D8] pb-2.5">
                  <span className="font-semibold text-[#1C2420]">
                    Concierge Response
                  </span>
                  <span className="font-mono">{conciergeModelUsed}</span>
                </div>
                <div className="text-sm text-[#1C2420] whitespace-pre-wrap leading-relaxed">
                  {conciergeReply}
                </div>

                {/* Display Maps Grounding and Search Grounding URLs & Review Snippets */}
                {groundingChunks.length > 0 && (
                  <div className="pt-3 border-t border-[#E5E0D8]">
                    <p className="text-xs font-semibold text-[#1C2420] mb-2">
                      Verified Grounding Sources & Place Links:
                    </p>
                    <ul className="space-y-1.5 text-xs">
                      {groundingChunks.map((chunk, i) => {
                        if (chunk.maps?.uri) {
                          return (
                            <li key={i} className="space-y-1">
                              <a
                                href={chunk.maps.uri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[#1B3B2B] font-medium hover:underline"
                              >
                                <MapPin className="w-3.5 h-3.5" />
                                <span>
                                  {chunk.maps.title || 'Google Maps Place Link'}
                                </span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                              {chunk.maps.placeAnswerSources?.reviewSnippets?.map(
                                (snip, j) => (
                                  <p
                                    key={j}
                                    className="pl-5 text-[#4A5550] italic"
                                  >
                                    "{snip.content}"{' '}
                                    {snip.uri && (
                                      <a
                                        href={snip.uri}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="underline not-italic text-[#1B3B2B]"
                                      >
                                        Source
                                      </a>
                                    )}
                                  </p>
                                )
                              )}
                            </li>
                          );
                        }
                        if (chunk.web?.uri) {
                          return (
                            <li key={i}>
                              <a
                                href={chunk.web.uri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[#1B3B2B] font-medium hover:underline"
                              >
                                <Globe className="w-3.5 h-3.5" />
                                <span>{chunk.web.title || chunk.web.uri}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </li>
                          );
                        }
                        return null;
                      })}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PHOTO & VIDEO ANALYZER (gemini-4-neon) */}
        {activeTab === 'media-analyzer' && (
          <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8 shadow-sm">
            <div className="pb-5 mb-6 border-b border-[#E5E0D8]">
              <h3 className="text-lg font-semibold text-[#1C2420]">
                Analyze Travel Photos & Video Clips (Gemini 4 Neon)
              </h3>
              <p className="text-xs text-[#4A5550] mt-0.5">
                Upload a photo of a train ticket, local signboard, or short video clip around Anpara/Sonbhadra for instant AI analysis.
              </p>
            </div>

            <form onSubmit={handleAnalyzeMedia} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1C2420] mb-1.5">
                    Select Photo or Video File
                  </label>
                  <label className="flex items-center justify-center gap-2 px-4 py-3 bg-[#FAF8F5] border border-dashed border-[#C5A059] rounded-lg text-xs font-medium text-[#1C2420] cursor-pointer hover:bg-[#F3EFEA] transition-colors">
                    <Upload className="w-4 h-4 text-[#1B3B2B]" />
                    <span>
                      {mediaFileName || 'Choose Image (JPG/PNG) or Video (MP4)'}
                    </span>
                    <input
                      type="file"
                      accept="image/*,video/*"
                      onChange={handleMediaFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label
                    htmlFor="mediaPrompt"
                    className="block text-xs font-medium text-[#1C2420] mb-1.5"
                  >
                    Analysis Question
                  </label>
                  <input
                    id="mediaPrompt"
                    type="text"
                    value={mediaPrompt}
                    onChange={(e) => setMediaPrompt(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={mediaLoading}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                {mediaLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 text-[#C5A059]" />
                )}
                <span>Analyze with Gemini 4 Neon</span>
              </button>
            </form>

            {mediaError && (
              <div className="mt-4 p-3.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900">
                {mediaError}
              </div>
            )}

            {mediaAnalysisResult && (
              <div className="mt-6 p-5 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl">
                <p className="text-xs font-semibold text-[#1B3B2B] mb-2">
                  Gemini 4 Neon Multimodal Analysis:
                </p>
                <div className="text-sm text-[#1C2420] whitespace-pre-wrap leading-relaxed">
                  {mediaAnalysisResult}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: VISUAL POSTCARD & VIDEO STUDIO */}
        {activeTab === 'creative-studio' && (
          <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E5E0D8]">
              <div>
                <h3 className="text-lg font-semibold text-[#1C2420]">
                  Sonbhadra Travel Postcard & Promotional Concept Studio
                </h3>
                <p className="text-xs text-[#4A5550] mt-0.5">
                  Create custom regional travel postcards, edit uploaded photos, or animate scenes into video. (Clearly labeled as AI creative concepts—never presented as actual hotel rooms).
                </p>
              </div>

              <div className="flex items-center gap-1.5 bg-[#FAF8F5] p-1 rounded-lg border border-[#E5E0D8]">
                <button
                  type="button"
                  onClick={() => setStudioMode('image')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    studioMode === 'image'
                      ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                      : 'text-[#4A5550]'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Create / Edit Image</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStudioMode('video')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    studioMode === 'video'
                      ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                      : 'text-[#4A5550]'
                  }`}
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>Generate / Animate Video</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleRunCreativeStudio} className="space-y-4">
              <div>
                <label
                  htmlFor="studioPrompt"
                  className="block text-xs font-medium text-[#1C2420] mb-1.5"
                >
                  Creative Prompt
                </label>
                <textarea
                  id="studioPrompt"
                  rows={2}
                  value={studioPrompt}
                  onChange={(e) => setStudioPrompt(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              {studioMode === 'image' ? (
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label
                      htmlFor="imageModelChoice"
                      className="block text-xs font-medium text-[#1C2420] mb-1.5"
                    >
                      Image Model
                    </label>
                    <select
                      id="imageModelChoice"
                      value={imageModelChoice}
                      onChange={(e) =>
                        setImageModelChoice(e.target.value as any)
                      }
                      className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg"
                    >
                      <option value="gemini-nano-banana-2.1">
                        gemini-nano-banana-2.1
                      </option>
                      <option value="gemini-3-pro-image-preview">
                        gemini-3-pro-image-preview (Studio)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="imageAspectRatio"
                      className="block text-xs font-medium text-[#1C2420] mb-1.5"
                    >
                      Aspect Ratio
                    </label>
                    <select
                      id="imageAspectRatio"
                      value={imageAspectRatio}
                      onChange={(e) => setImageAspectRatio(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg"
                    >
                      {[
                        '1:1',
                        '2:3',
                        '3:2',
                        '3:4',
                        '4:3',
                        '9:16',
                        '16:9',
                        '21:9',
                      ].map((ratio) => (
                        <option key={ratio} value={ratio}>
                          {ratio}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="imageSize"
                      className="block text-xs font-medium text-[#1C2420] mb-1.5"
                    >
                      Resolution Size
                    </label>
                    <select
                      id="imageSize"
                      value={imageSize}
                      onChange={(e) =>
                        setImageSize(e.target.value as '1K' | '2K' | '4K')
                      }
                      className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg"
                    >
                      <option value="1K">1K</option>
                      <option value="2K">2K</option>
                      <option value="4K">4K</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1C2420] mb-1.5">
                      Optional Image to Edit
                    </label>
                    <label className="flex items-center justify-center gap-1.5 px-3 py-2 bg-[#FAF8F5] border border-dashed border-[#D5CFC4] rounded-lg text-xs text-[#4A5550] cursor-pointer hover:bg-[#F3EFEA] truncate">
                      <Upload className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        {studioRefImageName || 'Upload Reference Photo'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleStudioRefUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="videoAspectRatio"
                      className="block text-xs font-medium text-[#1C2420] mb-1.5"
                    >
                      Video Aspect Ratio (gemini-omni-1.2-flash)
                    </label>
                    <select
                      id="videoAspectRatio"
                      value={videoAspectRatio}
                      onChange={(e) =>
                        setVideoAspectRatio(e.target.value as '16:9' | '9:16')
                      }
                      className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#D5CFC4] rounded-lg"
                    >
                      <option value="16:9">16:9 (Landscape)</option>
                      <option value="9:16">9:16 (Portrait)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1C2420] mb-1.5">
                      Optional Starting Photo to Animate into Video
                    </label>
                    <label className="flex items-center justify-center gap-1.5 px-3 py-2 bg-[#FAF8F5] border border-dashed border-[#D5CFC4] rounded-lg text-xs text-[#4A5550] cursor-pointer hover:bg-[#F3EFEA] truncate">
                      <Upload className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        {studioRefImageName || 'Upload Photo to Animate'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleStudioRefUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={studioLoading}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                {studioLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 text-[#C5A059]" />
                )}
                <span>
                  {studioMode === 'image'
                    ? 'Generate / Edit Concept Image'
                    : 'Generate / Animate Video (Omni Flash)'}
                </span>
              </button>
            </form>

            {studioError && (
              <div className="mt-4 p-3.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900">
                {studioError}
              </div>
            )}

            {generatedImageUrl && (
              <div className="mt-6 p-4 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl">
                <p className="text-xs text-[#4A5550] mb-2">
                  Generated Concept Visual ({imageModelChoice} ·{' '}
                  {imageAspectRatio} · {imageSize}):
                </p>
                <img
                  src={generatedImageUrl}
                  alt="AI generated regional concept artwork"
                  referrerPolicy="no-referrer"
                  className="max-h-96 rounded-lg border border-[#E5E0D8] mx-auto"
                />
              </div>
            )}

            {generatedVideoUrl && (
              <div className="mt-6 p-4 bg-[#FAF8F5] border border-[#E5E0D8] rounded-xl">
                <p className="text-xs text-[#4A5550] mb-2">
                  Generated Concept Video (gemini-omni-1.2-flash ·{' '}
                  {videoAspectRatio}):
                </p>
                <video
                  controls
                  src={generatedVideoUrl}
                  className="max-h-96 rounded-lg border border-[#E5E0D8] mx-auto"
                />
              </div>
            )}
          </div>
        )}

        {/* TAB 4: LIVE VOICE CONCIERGE (gemini-3.8-live) */}
        {activeTab === 'live-voice' && (
          <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E5E0D8]">
              <div>
                <h3 className="text-lg font-semibold text-[#1C2420]">
                  Real-Time Voice Conversation with Hotel Concierge (Gemini 3.8 Live)
                </h3>
                <p className="text-xs text-[#4A5550] mt-0.5">
                  Speak naturally in English or Hindi about our Anpara location, verified room amenities, or directions from NH-75.
                </p>
              </div>

              {!liveConnected ? (
                <button
                  type="button"
                  onClick={startLiveSession}
                  disabled={liveConnecting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAF8F5] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  {liveConnecting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Radio className="w-4 h-4 text-[#C5A059]" />
                  )}
                  <span>
                    {liveConnecting
                      ? 'Connecting Live Voice...'
                      : 'Start Live Voice Conversation'}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopLiveSession}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <Square className="w-4 h-4" />
                  <span>End Voice Session</span>
                </button>
              )}
            </div>

            {liveError && (
              <div className="mb-4 p-3.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900">
                {liveError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg">
                <p className="text-xs font-semibold text-[#1C2420] mb-1">
                  Your Spoken Input Transcript:
                </p>
                <p className="text-xs text-[#4A5550] min-h-[60px]">
                  {liveInputTranscript ||
                    (liveConnected
                      ? 'Listening to your microphone (16kHz PCM)...'
                      : 'Click "Start Live Voice Conversation" to begin speaking.')}
                </p>
              </div>

              <div className="p-4 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg">
                <p className="text-xs font-semibold text-[#1B3B2B] mb-1">
                  Live Concierge Spoken Response (24kHz Audio):
                </p>
                <p className="text-xs text-[#4A5550] min-h-[60px]">
                  {liveOutputTranscript ||
                    'Concierge audio responses will stream here in real time.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
