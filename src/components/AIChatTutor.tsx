import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { geminiService } from '../services/gemini';
import { speechService } from '../services/speech';
import {
  Send,
  Mic,
  Volume2,
  VolumeX,
  Sparkles,
  Bot,
  User,
  Key,
  ExternalLink,
  Check,
  X,
  RotateCcw,
  Eye,
  EyeOff
} from 'lucide-react';
import type { ChatMessage, Language } from '../types';

export const AIChatTutor: React.FC = () => {
  const { activeLanguage, setActiveLanguage, geminiApiKey, setGeminiApiKey, addToast } = useApp();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Vanakkam Safrin! 👋 I am your ChatGPT-style AI Assistant.\n\nProgramming, Math calculations, Science, General Knowledge, Career & Resume tips nu enna kettalum answer pannuven! Type or speak your question in English, Tamil, or Tanglish.',
      timestamp: 'Just now',
      language: 'tanglish'
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [activeTTSId, setActiveTTSId] = useState<string | null>(null);

  // API Key Modal State
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [inputKey, setInputKey] = useState(geminiApiKey || '');
  const [showKeySecret, setShowKeySecret] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    setInputKey(geminiApiKey || '');
  }, [geminiApiKey]);

  const suggestedPrompts = [
    'React useState vs useEffect',
    'Calculate 15% of 850 with steps',
    'Write a Python web scraper script',
    'Explain Photosynthesis in Tanglish',
    'How to make delicious Masala Chai',
    'Top 5 Interview tips for Freshers',
    'Write a formal college leave email',
    'Explain Newton 3 Laws of Motion'
  ];

  const handleSendMessage = async (textToSend?: string, isVoice: boolean = false) => {
    const text = (textToSend || inputText).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: activeLanguage,
      isVoiceInput: isVoice
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    const history = messages.slice(-6).map(m => ({
      role: m.sender === 'user' ? ('user' as const) : ('model' as const),
      parts: [{ text: m.text }]
    }));

    try {
      const result = await geminiService.generateChatResponse(
        text,
        activeLanguage,
        text,
        history
      );

      const responseText = result?.responseText || 'Indha topic pathi kelunga, I will explain clearly!';
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language: activeLanguage
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsLoading(false);

      if (isVoice) {
        handleSpeak(aiMsg.id, aiMsg.text);
      }
    } catch (err) {
      console.error(err);
      setIsLoading(false);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: '⚠️ Temporary network delay. Please ask your question again or check your query!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language: activeLanguage
      };
      setMessages(prev => [...prev, fallbackMsg]);
    }
  };

  const handleVoiceInput = () => {
    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
      return;
    }

    setIsListening(true);
    setTranscript('');

    speechService.startListening(
      activeLanguage,
      (text, isFinal) => {
        setTranscript(text);
        if (isFinal && text.trim()) {
          setIsListening(false);
          handleSendMessage(text.trim(), true);
        }
      },
      (err) => {
        setIsListening(false);
        console.error(err);
      },
      () => {
        setIsListening(false);
      }
    );
  };

  const handleSpeak = (id: string, text: string) => {
    if (activeTTSId === id) {
      speechService.stopSpeaking();
      setActiveTTSId(null);
      return;
    }

    setActiveTTSId(id);
    speechService.speak(
      text,
      activeLanguage,
      () => setActiveTTSId(id),
      () => setActiveTTSId(null)
    );
  };

  const handleSaveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanKey = inputKey.trim();
    setGeminiApiKey(cleanKey);
    setIsKeyModalOpen(false);
    if (cleanKey) {
      addToast('ChatGPT Live Mode Active! 🚀', 'Connected to Google Gemini Live API. You can now ask literally ANY question in the world!', 'success');
    } else {
      addToast('Offline AI Mode Active', 'Switched back to built-in academic knowledge engine.', 'info');
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        sender: 'ai',
        text: 'New chat started! ✨ Enna topic pathi therinjikanum? Ask any question in English, Tamil, or Tanglish.',
        timestamp: 'Just now',
        language: activeLanguage
      }
    ]);
    addToast('Chat Cleared', 'Conversation history reset.', 'info');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 animate-in fade-in pb-12 flex flex-col h-[calc(100vh-8rem)]">
      
      {/* Header Bar */}
      <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-lg sm:text-xl text-slate-900">AI Assistant</h1>
              {geminiApiKey ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  ChatGPT Live
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold border border-slate-200">
                  Smart Offline Mode
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">Ask literally anything in English, Tamil, or Tanglish</p>
          </div>
        </div>

        {/* Right Action Tools */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* ChatGPT Key Button */}
          <button
            onClick={() => setIsKeyModalOpen(true)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-2xs ${
              geminiApiKey
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:opacity-95 shadow-indigo-500/20'
            }`}
            title="Configure Gemini API Key for ChatGPT-like live intelligence"
          >
            <Key className="w-3.5 h-3.5" />
            <span>{geminiApiKey ? 'Live API Active' : '⚡ Activate ChatGPT Mode'}</span>
          </button>

          {/* Clear Chat */}
          <button
            onClick={handleClearChat}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors border border-slate-200"
            title="Start New Chat"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Language selector in Chat */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            {(['tanglish', 'ta', 'en'] as Language[]).map(lang => (
              <button
                key={lang}
                onClick={() => setActiveLanguage(lang)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  activeLanguage === lang
                    ? 'bg-white text-indigo-700 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang === 'tanglish' ? 'Tanglish' : lang === 'ta' ? 'தமிழ்' : 'EN'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Suggested Prompts Pill Bar */}
      <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none flex-shrink-0">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" /> Prompts:
        </span>
        {suggestedPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            className="px-3 py-1.5 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold border border-indigo-200/80 whitespace-nowrap transition-all shadow-2xs"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Message History Container */}
      <div className="flex-1 bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 shadow-sm overflow-y-auto space-y-4">
        {messages.map((msg) => {
          const isAI = msg.sender === 'ai';
          const isTTSActive = activeTTSId === msg.id;

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isAI ? 'justify-start' : 'justify-end'}`}
            >
              {isAI && (
                <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm mt-1">
                  <Bot className="w-4.5 h-4.5" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-3xl p-4 text-xs sm:text-sm leading-relaxed shadow-xs relative ${
                  isAI
                    ? 'bg-slate-50 border border-slate-200 text-slate-800 rounded-tl-sm'
                    : 'bg-indigo-600 text-white font-medium rounded-tr-sm'
                }`}
              >
                {msg.isVoiceInput && (
                  <span className="inline-flex items-center gap-1 text-[10px] bg-indigo-500 text-indigo-100 px-2 py-0.5 rounded-full font-bold mb-1.5">
                    <Mic className="w-3 h-3" /> Voice Question
                  </span>
                )}

                <div className="whitespace-pre-line font-sans">{msg.text}</div>

                <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/60 text-[10px] text-slate-400">
                  <span>{msg.timestamp}</span>

                  {isAI && (
                    <button
                      onClick={() => handleSpeak(msg.id, msg.text)}
                      className={`flex items-center gap-1 font-bold px-2 py-0.5 rounded-lg transition-colors ${
                        isTTSActive
                          ? 'bg-indigo-600 text-white'
                          : 'text-indigo-600 hover:bg-indigo-100'
                      }`}
                    >
                      {isTTSActive ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      <span>{isTTSActive ? 'Stop' : 'Speak'}</span>
                    </button>
                  )}
                </div>
              </div>

              {!isAI && (
                <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm mt-1">
                  <User className="w-4.5 h-4.5" />
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <Bot className="w-4.5 h-4.5" />
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs text-slate-500 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600 animate-spin" />
              <span>AI Assistant is generating answer...</span>
            </div>
          </div>
        )}

        {isListening && (
          <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-3 text-xs text-indigo-900 flex items-center justify-between animate-pulse">
            <div className="flex items-center gap-2">
              <Mic className="w-4 h-4 text-rose-500 animate-bounce" />
              <span>Listening... {transcript ? `"${transcript}"` : 'Speak your question now'}</span>
            </div>
            <button
              onClick={() => speechService.stopListening()}
              className="text-[10px] font-bold bg-indigo-600 text-white px-2 py-1 rounded-lg"
            >
              Cancel
            </button>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-center gap-2 bg-white border border-slate-200 rounded-3xl p-2 shadow-md flex-shrink-0"
      >
        <button
          type="button"
          onClick={handleVoiceInput}
          className={`p-3 rounded-2xl font-bold transition-all ${
            isListening
              ? 'bg-rose-500 text-white animate-pulse shadow-md shadow-rose-500/30'
              : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
          }`}
          title="Ask by Voice"
        >
          <Mic className="w-5 h-5" />
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={
            activeLanguage === 'tanglish'
              ? 'Ask anything like ChatGPT... (e.g. React useState vs useEffect, 15% of 850, Chai recipe)'
              : activeLanguage === 'ta'
              ? 'ChatGPT போன்று எதையும் கேட்கவும்... (நிரலாக்கம், அறிவியல், கணிதம்)'
              : 'Ask anything like ChatGPT... (code, math, science, essays)'
          }
          className="flex-1 px-3 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none bg-transparent"
        />

        <button
          type="submit"
          disabled={!inputText.trim()}
          className="p-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold transition-all shadow-md shadow-indigo-600/20"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>

      {/* API Key Modal */}
      {isKeyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full p-6 shadow-2xl relative text-slate-900">
            <button
              onClick={() => setIsKeyModalOpen(false)}
              className="absolute top-5 right-5 p-1 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20">
                <Key className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">ChatGPT Mode (Live AI)</h3>
                <p className="text-xs text-slate-500">Connect Google Gemini API Key (100% Free)</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Connect your free Google Gemini API key to unlock full live ChatGPT capability! It answers <strong>any question on earth</strong> (Coding in any language, Math with steps, Science, Essays, Resume, History) in Tanglish, Tamil, or English.
            </p>

            <div className="bg-indigo-50/70 border border-indigo-100 rounded-2xl p-3 mb-4 text-xs text-indigo-950 space-y-2">
              <div className="font-bold text-indigo-900 flex items-center justify-between">
                <span>Free API Key Eduthu Poduvathu Epdi?</span>
                <span className="text-[10px] bg-indigo-200/80 px-2 py-0.5 rounded-full font-bold">Free</span>
              </div>
              <ol className="list-decimal list-inside space-y-1 text-slate-700">
                <li>
                  <a
                    href="https://aistudio.google.com/app/apikey"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 font-bold underline inline-flex items-center gap-1 hover:text-indigo-800"
                  >
                    Google AI Studio (Click here) <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>Sign in with your Google account & click <strong>"Create API key"</strong>.</li>
                <li>Copy the key and paste it below. Zero cost!</li>
              </ol>
            </div>

            <form onSubmit={handleSaveApiKey} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Google Gemini API Key:
                </label>
                <div className="relative">
                  <input
                    type={showKeySecret ? 'text' : 'password'}
                    value={inputKey}
                    onChange={(e) => setInputKey(e.target.value)}
                    placeholder="AIzaSy..."
                    className="w-full px-3.5 py-2.5 text-xs font-mono bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKeySecret(!showKeySecret)}
                    className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
                  >
                    {showKeySecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Save & Activate Live Mode</span>
                </button>
                {geminiApiKey && (
                  <button
                    type="button"
                    onClick={() => {
                      setInputKey('');
                      setGeminiApiKey('');
                      setIsKeyModalOpen(false);
                      addToast('API Key Removed', 'Reverted to offline intelligent academic engine.', 'info');
                    }}
                    className="py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-colors"
                  >
                    Disconnect
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
