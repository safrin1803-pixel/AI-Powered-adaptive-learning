import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speech';
import { geminiService } from '../services/gemini';
import {
  Mic,
  Volume2,
  VolumeX,
  X,
  Sparkles,
  RefreshCcw,
  Send,
  HelpCircle
} from 'lucide-react';
import type { Language } from '../types';

export const VoiceTutorModal: React.FC = () => {
  const { isVoiceModalOpen, setIsVoiceModalOpen, activeLanguage, setActiveLanguage } = useApp();
  const [status, setStatus] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('idle');
  const [transcript, setTranscript] = useState('');
  const [typedInput, setTypedInput] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [speechRate, setSpeechRate] = useState<number>(0.95);

  useEffect(() => {
    if (!isVoiceModalOpen) {
      speechService.stopListening();
      speechService.stopSpeaking();
      setStatus('idle');
      setErrorMsg('');
    } else {
      // Don't auto-trigger microphone on mount to avoid browser permission rejection
      setStatus('idle');
      setErrorMsg('');
    }
  }, [isVoiceModalOpen]);

  const handleStartListening = () => {
    speechService.stopSpeaking();
    setErrorMsg('');
    setTranscript('');
    setStatus('listening');

    const success = speechService.startListening(
      activeLanguage,
      (text, isFinal) => {
        setTranscript(text);
        if (isFinal && text.trim()) {
          processVoiceInput(text.trim());
        }
      },
      (err) => {
        setErrorMsg(err);
        setStatus('idle');
      },
      () => {
        if (status === 'listening') {
          setStatus('idle');
        }
      }
    );

    if (!success) {
      setStatus('idle');
    }
  };

  const handleStopListening = () => {
    speechService.stopListening();
    if (transcript.trim()) {
      processVoiceInput(transcript.trim());
    } else {
      setStatus('idle');
    }
  };

  const processVoiceInput = async (spokenText: string) => {
    speechService.stopListening();
    setStatus('thinking');
    setErrorMsg('');
    setTranscript(spokenText);

    try {
      const result = await geminiService.generateChatResponse(
        spokenText,
        activeLanguage,
        spokenText
      );

      const responseText = result?.responseText || 'Processed your query successfully.';
      setAiResponse(responseText);
      setStatus('speaking');

      // Prepare clean, punchy spoken audio text so SpeechSynthesis starts immediately without freezing
      const cleanSpoken = responseText
        .replace(/[*#`_~>]/g, '')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/\n+/g, ' ')
        .trim();
      
      const spokenSummary = cleanSpoken.length > 250
        ? cleanSpoken.slice(0, 250).replace(/[^.!?]+$/, '') || cleanSpoken.slice(0, 200)
        : cleanSpoken;

      speechService.speak(
        spokenSummary,
        activeLanguage,
        () => setStatus('speaking'),
        () => setStatus('idle'),
        speechRate
      );
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to process voice response. Please try again.');
      setStatus('idle');
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedInput.trim()) return;
    const q = typedInput.trim();
    setTypedInput('');
    processVoiceInput(q);
  };

  const handleQuickPrompt = (promptText: string) => {
    setTranscript(promptText);
    processVoiceInput(promptText);
  };

  const handleReplaySpeaking = () => {
    if (!aiResponse) return;
    setStatus('speaking');
    speechService.speak(
      aiResponse,
      activeLanguage,
      () => setStatus('speaking'),
      () => setStatus('idle'),
      speechRate
    );
  };

  const handleStopSpeaking = () => {
    speechService.stopSpeaking();
    setStatus('idle');
  };

  if (!isVoiceModalOpen) return null;

  const quickPrompts = activeLanguage === 'ta'
    ? [
        'பைத்தான் லூப்ஸ் எளிமையாக விளக்கு',
        'ஸ்டாக் மற்றும் கியூ வித்தியாசம் என்ன?',
        'மெஷின் லேர்னிங் என்றால் என்ன?',
        'SQL ஜாயின்ஸ் வகைகள் விளக்கு'
      ]
    : activeLanguage === 'tanglish'
    ? [
        'Python Loops puriyala, simple ah explain pannu',
        'Stack vs Queue difference enna?',
        'Machine learning basics sollu',
        'SQL Joins epdi work aagum?'
      ]
    : [
        'Explain Python Loops with examples',
        'What is the difference between Stack and Queue?',
        'Explain Machine Learning fundamentals',
        'How do SQL Joins work?'
      ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-slate-900 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl text-white relative overflow-hidden max-h-[92vh] overflow-y-auto">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-600/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-600/30 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between relative z-10 border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Full Voice AI Tutor</h3>
              <p className="text-xs text-indigo-300">Speak or type your doubts in English, Tamil, or Tanglish</p>
            </div>
          </div>
          <button
            onClick={() => {
              speechService.stopSpeaking();
              speechService.stopListening();
              setIsVoiceModalOpen(false);
            }}
            className="text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language & Speed Selector Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60">
            {(['tanglish', 'ta', 'en'] as Language[]).map(lang => (
              <button
                key={lang}
                onClick={() => setActiveLanguage(lang)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  activeLanguage === lang
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {lang === 'tanglish' ? 'Tanglish' : lang === 'ta' ? 'தமிழ்' : 'English'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 text-[11px] text-slate-400 bg-slate-800/60 px-2.5 py-1 rounded-xl border border-slate-700/60">
            <span>Voice Speed:</span>
            {[0.8, 1.0, 1.2].map(speed => (
              <button
                key={speed}
                type="button"
                onClick={() => setSpeechRate(speed)}
                className={`px-1.5 py-0.5 rounded font-bold transition-colors ${
                  speechRate === speed ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>
        </div>

        {/* Center Mic Interactive Area */}
        <div className="flex flex-col items-center justify-center my-4 relative z-10">
          <div className="relative mb-4">
            {status === 'listening' && (
              <div className="absolute -inset-3 rounded-full bg-rose-500/30 animate-ping pointer-events-none" />
            )}
            {status === 'speaking' && (
              <div className="absolute -inset-3 rounded-full bg-purple-500/30 animate-pulse pointer-events-none" />
            )}

            <button
              type="button"
              onClick={() => {
                if (status === 'listening') {
                  handleStopListening();
                } else if (status === 'speaking') {
                  handleStopSpeaking();
                } else if (status === 'thinking') {
                  speechService.stopSpeaking();
                  setStatus('idle');
                } else {
                  handleStartListening();
                }
              }}
              className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center transition-all transform hover:scale-105 shadow-2xl relative border-4 cursor-pointer ${
                status === 'listening'
                  ? 'bg-gradient-to-tr from-rose-500 to-indigo-600 border-rose-300 shadow-rose-500/40'
                  : status === 'speaking'
                  ? 'bg-gradient-to-tr from-purple-600 to-indigo-600 border-purple-300 shadow-purple-500/40'
                  : status === 'thinking'
                  ? 'bg-gradient-to-tr from-amber-500 to-indigo-600 border-amber-300 animate-spin-slow'
                  : 'bg-gradient-to-tr from-indigo-600 to-purple-600 border-indigo-400/40 shadow-indigo-600/40 hover:border-indigo-300'
              }`}
            >
              {status === 'listening' ? (
                <Mic className="w-10 h-10 text-white animate-bounce-short" />
              ) : status === 'speaking' ? (
                <Volume2 className="w-10 h-10 text-white animate-pulse" />
              ) : status === 'thinking' ? (
                <Sparkles className="w-10 h-10 text-white animate-spin" />
              ) : (
                <Mic className="w-10 h-10 text-white" />
              )}
            </button>
          </div>

          {/* Sound Wave Animation */}
          {(status === 'listening' || status === 'speaking') && (
            <div className="flex items-center gap-1.5 h-6 my-1">
              <span className="w-1.5 bg-indigo-400 rounded-full animate-soundwave-1 h-3" />
              <span className="w-1.5 bg-purple-400 rounded-full animate-soundwave-2 h-5" />
              <span className="w-1.5 bg-pink-400 rounded-full animate-soundwave-3 h-4" />
              <span className="w-1.5 bg-indigo-400 rounded-full animate-soundwave-4 h-6" />
              <span className="w-1.5 bg-purple-400 rounded-full animate-soundwave-5 h-3" />
            </div>
          )}

          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">
              {status === 'listening'
                ? '🔴 Listening... Speak clearly'
                : status === 'thinking'
                ? '🧠 AI Tutor Thinking...'
                : status === 'speaking'
                ? '🔊 AI Tutor Speaking...'
                : 'Tap Microphone to Speak or Type Below'}
            </span>
            {status === 'thinking' && (
              <div className="mt-2">
                <button
                  type="button"
                  onClick={() => {
                    speechService.stopSpeaking();
                    setStatus('idle');
                  }}
                  className="px-3 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-full text-[11px] font-semibold transition-all inline-flex items-center gap-1 cursor-pointer"
                >
                  Click to Cancel
                </button>
              </div>
            )}
            {errorMsg && (
              <p className="text-xs text-rose-300 mt-2 bg-rose-950/70 px-3 py-1.5 rounded-xl border border-rose-800/50 max-w-md">
                {errorMsg}
              </p>
            )}
          </div>
        </div>

        {/* Quick Voice Question Suggestions */}
        <div className="mb-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5 flex items-center gap-1">
            <HelpCircle className="w-3 h-3 text-indigo-400" /> Quick Voice Questions:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleQuickPrompt(prompt)}
                className="px-2.5 py-1 rounded-xl bg-slate-800/80 hover:bg-indigo-600/60 text-slate-300 hover:text-white text-xs border border-slate-700 transition-all text-left truncate max-w-full"
              >
                🎙️ {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Transcript & Response Area */}
        <div className="space-y-3 bg-slate-950/70 border border-slate-800 rounded-2xl p-4 max-h-52 overflow-y-auto mb-4">
          {transcript && (
            <div className="text-xs text-slate-300 border-b border-slate-800/80 pb-2">
              <span className="font-bold text-indigo-400 flex items-center gap-1">
                <Mic className="w-3 h-3" /> You Asked:
              </span>
              <p className="mt-1 italic text-slate-200">"{transcript}"</p>
            </div>
          )}
          {aiResponse ? (
            <div className="text-xs text-slate-200">
              <span className="font-bold text-purple-400 flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5" /> AI Tutor Response:
              </span>
              <p className="mt-1.5 whitespace-pre-line leading-relaxed font-sans">{aiResponse}</p>
            </div>
          ) : (
            !transcript && (
              <p className="text-xs text-slate-500 text-center italic py-2">
                Click the microphone and speak your doubt, or select any question above!
              </p>
            )
          )}
        </div>

        {/* Text Input Fallback Bar (Type your question if mic unavailable) */}
        <form onSubmit={handleTextSubmit} className="flex items-center gap-2 mb-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={typedInput}
              onChange={(e) => setTypedInput(e.target.value)}
              placeholder="Or type your question here..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            disabled={!typedInput.trim()}
            className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white transition-all shadow-md flex-shrink-0"
            title="Ask Tutor"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Controls Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs">
          <button
            type="button"
            onClick={handleStartListening}
            className="flex items-center gap-1.5 text-indigo-300 hover:text-white transition-colors font-medium"
          >
            <RefreshCcw className="w-3.5 h-3.5" /> Speak Again
          </button>

          <div className="flex items-center gap-2">
            {aiResponse && (
              <button
                type="button"
                onClick={handleReplaySpeaking}
                className="flex items-center gap-1 px-2.5 py-1 bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 rounded-lg transition-colors text-[11px]"
              >
                <Volume2 className="w-3.5 h-3.5" /> Replay Voice
              </button>
            )}

            {status === 'speaking' && (
              <button
                type="button"
                onClick={handleStopSpeaking}
                className="flex items-center gap-1 px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg transition-colors font-semibold"
              >
                <VolumeX className="w-3.5 h-3.5" /> Stop Audio
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
