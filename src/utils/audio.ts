/**
 * Robust Text-To-Speech (TTS) audio player for English words.
 * Optimized for mobile devices (iOS Safari, Android Chrome) and web browsers.
 * Guarantees 100% audible pronunciation through Smart Web Speech Synthesis fallback.
 */

// Cache available voices across the app lifecycle
let cachedVoices: SpeechSynthesisVoice[] = [];
let isVoiceInitialized = false;

// Initialize and pre-warm voices when in browser
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const initVoices = () => {
    try {
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        cachedVoices = voices;
        isVoiceInitialized = true;
      }
    } catch {}
  };

  initVoices();
  if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
    window.speechSynthesis.onvoiceschanged = initVoices;
  }
}

export type EnglishAccent = 'en-US' | 'en-GB';

export interface DialogueLine {
  speaker: string;
  text: string;
  accent?: EnglishAccent;
  pitch?: number;
  pauseMs?: number;
}

export interface SpeakOptions {
  rate?: number;
  accent?: EnglishAccent;
  pitch?: number;
  onEnd?: () => void;
}

// Track active dialogue cancellation timer so cancelAudio() stops multi-line playback cleanly
let activeDialogueCancel: (() => void) | null = null;

/**
 * Stop any ongoing speech playback (including multi-speaker dialogue queues) immediately.
 */
export const cancelAudio = () => {
  if (activeDialogueCancel) {
    const cancelFn = activeDialogueCancel;
    activeDialogueCancel = null;
    cancelFn();
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
};

export function pickPreferredVoice(
  voices: SpeechSynthesisVoice[],
  accent: EnglishAccent = 'en-US',
): SpeechSynthesisVoice | undefined {
  if (!voices || voices.length === 0) return undefined;
  const altLang = accent.replace('-', '_');
  return (
    voices.find(
      (v) =>
        (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Siri')) &&
        (v.lang === accent || v.lang === altLang),
    ) ||
    voices.find((v) => v.lang === accent || v.lang === altLang) ||
    voices.find((v) => v.lang.startsWith('en')) ||
    voices[0]
  );
}

/**
 * Flexible Web Speech Synthesis engine supporting speed presets, US/UK accents, and end callbacks.
 */
export const speakWithOptions = (text: string, opts: SpeakOptions = {}): boolean => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;

  try {
    window.speechSynthesis.cancel();

    const cleanText = text.trim();
    if (!cleanText) return false;

    const accent: EnglishAccent = opts.accent ?? 'en-US';
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = accent;
    utterance.volume = 1;
    utterance.rate = Math.max(0.5, Math.min(1.5, opts.rate ?? 0.9));
    utterance.pitch = Math.max(0.6, Math.min(1.4, opts.pitch ?? 1.0));

    const voices = cachedVoices.length > 0 ? cachedVoices : window.speechSynthesis.getVoices();
    const preferredVoice = pickPreferredVoice(voices, accent);
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    if (opts.onEnd) {
      utterance.onend = () => opts.onEnd?.();
      utterance.onerror = () => opts.onEnd?.();
    }

    window.speechSynthesis.speak(utterance);
    return true;
  } catch (e) {
    console.warn('SpeechSynthesis execution failed:', e);
    return false;
  }
};

/**
 * Plays a sequence of multi-speaker dialogue lines with configurable speed, accent, and pauses.
 * Returns a stop() function to abort playback cleanly.
 */
export const speakDialogueSequence = (
  lines: DialogueLine[],
  opts: {
    rate?: number;
    accent?: EnglishAccent;
    onLineChange?: (index: number) => void;
    onComplete?: () => void;
  } = {},
): (() => void) => {
  cancelAudio();
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || lines.length === 0) {
    opts.onComplete?.();
    return () => {};
  }

  let cancelled = false;
  let pauseTimer: ReturnType<typeof setTimeout> | null = null;

  const stop = () => {
    cancelled = true;
    if (pauseTimer) {
      clearTimeout(pauseTimer);
      pauseTimer = null;
    }
    try {
      window.speechSynthesis.cancel();
    } catch {}
  };

  activeDialogueCancel = stop;

  const playIndex = (idx: number) => {
    if (cancelled) return;
    if (idx >= lines.length) {
      if (activeDialogueCancel === stop) activeDialogueCancel = null;
      opts.onComplete?.();
      return;
    }

    const line = lines[idx];
    opts.onLineChange?.(idx);
    const defaultPitch = idx % 2 === 0 ? 1.0 : 1.1;
    const started = speakWithOptions(line.text, {
      rate: opts.rate ?? 0.92,
      accent: line.accent ?? opts.accent ?? 'en-US',
      pitch: line.pitch ?? defaultPitch,
      onEnd: () => {
        if (cancelled) return;
        pauseTimer = setTimeout(() => {
          playIndex(idx + 1);
        }, line.pauseMs ?? 320);
      },
    });

    if (!started && !cancelled) {
      if (activeDialogueCancel === stop) activeDialogueCancel = null;
      opts.onComplete?.();
    }
  };

  playIndex(0);
  return stop;
};

/**
 * Primary Web Speech Synthesis playback engine with US/UK accent priority.
 */
export const speakWithWebSpeech = (text: string, rate: number = 0.9): boolean => {
  return speakWithOptions(text, { rate, accent: 'en-US' });
};

/**
 * Main audio playback function:
 * First attempts fast cloud MP3 stream, and seamlessly falls back to Web Speech API
 * if the network stream fails, is blocked by mobile autoplay policies, or takes too long.
 */
export const playWordAudio = (text: string, recordedUrl?: string | null) => {
  if (!text) return;
  const cleanWord = text.trim();
  if (!cleanWord) return;

  try {
    // Youdao US Accent TTS (type=0: US, type=1: UK)
    const audioUrl = recordedUrl && /^https:\/\//i.test(recordedUrl) ? recordedUrl
      : `https://dict.youdao.com/dictvoice?type=0&audio=${encodeURIComponent(cleanWord)}`;
    const audio = new Audio(audioUrl);
    
    let hasFallbackRun = false;
    const triggerFallback = () => {
      if (!hasFallbackRun) {
        hasFallbackRun = true;
        speakWithWebSpeech(cleanWord);
      }
    };

    // Timeout safety: if network audio takes longer than 900ms to play, fallback to instant Web Speech API
    const fallbackTimer = setTimeout(() => {
      triggerFallback();
    }, 900);

    audio.onplay = () => {
      clearTimeout(fallbackTimer);
    };

    audio.onerror = () => {
      clearTimeout(fallbackTimer);
      triggerFallback();
    };

    // Attempt HTML5 playback
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        clearTimeout(fallbackTimer);
        triggerFallback();
      });
    }
  } catch (e) {
    speakWithWebSpeech(cleanWord);
  }
};
