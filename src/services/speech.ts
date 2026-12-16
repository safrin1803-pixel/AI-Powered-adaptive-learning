import type { Language } from '../types';

interface SpeechRecognitionEvent {
  resultIndex: number;
  results: {
    [key: number]: {
      [key: number]: {
        transcript: string;
      };
      isFinal: boolean;
    };
  };
}

interface SpeechRecognitionErrorEvent {
  error: string;
  message?: string;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  }
}

export class SpeechService {
  private recognition: SpeechRecognitionInstance | null = null;
  private isListening = false;
  private synth: SpeechSynthesis | null = typeof window !== 'undefined' ? window.speechSynthesis : null;
  private cachedVoices: SpeechSynthesisVoice[] = [];

  constructor() {
    this.initVoices();
  }

  private initVoices(): void {
    if (this.synth) {
      this.cachedVoices = this.synth.getVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => {
          if (this.synth) {
            this.cachedVoices = this.synth.getVoices();
          }
        };
      }
    }
  }

  public isSpeechSupported(): boolean {
    return !!(typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition));
  }

  public isTTSSupported(): boolean {
    return !!(typeof window !== 'undefined' && window.speechSynthesis);
  }

  public getIsListening(): boolean {
    return this.isListening;
  }

  public startListening(
    language: Language,
    onResult: (transcript: string, isFinal: boolean) => void,
    onError: (error: string) => void,
    onEnd: () => void
  ): boolean {
    const SpeechRecognition = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
    if (!SpeechRecognition) {
      onError('Speech recognition is not supported in this browser. Please use text input or Chrome/Edge.');
      return false;
    }

    this.stopListening();

    try {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;

      if (language === 'ta') {
        this.recognition.lang = 'ta-IN';
      } else if (language === 'tanglish') {
        // Indian English recognizes mixed Tanglish words (Python, Loop, explain) with high accuracy
        this.recognition.lang = 'en-IN';
      } else {
        this.recognition.lang = 'en-US';
      }

      this.recognition.onresult = (event: SpeechRecognitionEvent) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < Object.keys(event.results).length; i++) {
          const item = event.results[i];
          if (item && item[0]) {
            const transcript = item[0].transcript;
            if (item.isFinal) {
              finalTranscript += transcript;
            } else {
              interimTranscript += transcript;
            }
          }
        }

        const text = finalTranscript || interimTranscript;
        onResult(text, !!finalTranscript);
      };

      this.recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        this.isListening = false;
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          onError('Microphone permission denied. Please allow microphone access or type your question below.');
        } else if (event.error === 'no-speech') {
          onError('No speech detected. Please tap the microphone and speak clearly.');
        } else {
          onError(`Voice input status: ${event.error}`);
        }
        onEnd();
      };

      this.recognition.onend = () => {
        this.isListening = false;
        onEnd();
      };

      this.recognition.start();
      this.isListening = true;
      return true;
    } catch (err) {
      console.warn('Speech recognition start failed:', err);
      this.isListening = false;
      onError('Could not initialize microphone. Please type your question below.');
      onEnd();
      return false;
    }
  }

  public stopListening(): void {
    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch (err) {
        console.warn('Recognition abort notice:', err);
      }
      this.recognition = null;
    }
    this.isListening = false;
  }

  public speak(
    text: string,
    language: Language = 'en',
    onStart?: () => void,
    onEnd?: () => void,
    rate: number = 0.95
  ): void {
    if (!this.synth) {
      if (onEnd) onEnd();
      return;
    }

    this.stopSpeaking();
    if (this.synth.paused) {
      try {
        this.synth.resume();
      } catch (e) {
        console.warn('Speech resume notice:', e);
      }
    }

    // Clean Markdown markers so voice reads smoothly
    const cleanText = text
      .replace(/[*#`_~>]/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\n+/g, '. ')
      .trim();

    if (!cleanText) {
      if (onEnd) onEnd();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);

    // Refresh voices if empty
    if (this.cachedVoices.length === 0) {
      this.cachedVoices = this.synth.getVoices();
    }

    const voices = this.cachedVoices;
    let selectedVoice: SpeechSynthesisVoice | undefined;

    if (language === 'ta') {
      selectedVoice = voices.find(v => v.lang.toLowerCase().includes('ta') || v.name.toLowerCase().includes('tamil'));
    } else if (language === 'tanglish') {
      selectedVoice = voices.find(v => v.lang.includes('en-IN') || v.lang.includes('ta') || v.name.toLowerCase().includes('india'));
    }

    if (!selectedVoice) {
      selectedVoice = voices.find(v => v.lang.includes('en-US') || v.lang.includes('en'));
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.rate = Math.max(0.7, Math.min(1.5, rate));
    utterance.pitch = 1.0;

    let ended = false;
    let safetyTimer: any = null;

    const safeEnd = () => {
      if (ended) return;
      ended = true;
      if (safetyTimer) clearTimeout(safetyTimer);
      if (onEnd) onEnd();
    };

    utterance.onstart = () => {
      if (onStart) onStart();
    };

    utterance.onend = () => {
      safeEnd();
    };

    utterance.onerror = (e) => {
      console.warn('Speech synthesis notice:', e);
      safeEnd();
    };

    // Calculate max safety timeout based on text length (avg ~12 chars per second)
    const maxDurationSec = Math.max(5, Math.ceil(cleanText.length / 10) + 3);
    safetyTimer = setTimeout(() => {
      safeEnd();
    }, maxDurationSec * 1000);

    try {
      this.synth.speak(utterance);
    } catch (err) {
      console.warn('Synth speak error:', err);
      safeEnd();
    }
  }

  public pauseSpeaking(): void {
    if (this.synth && this.synth.speaking) {
      this.synth.pause();
    }
  }

  public resumeSpeaking(): void {
    if (this.synth && this.synth.paused) {
      this.synth.resume();
    }
  }

  public stopSpeaking(): void {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  public isSpeaking(): boolean {
    return !!(this.synth && this.synth.speaking);
  }
}

export const speechService = new SpeechService();
