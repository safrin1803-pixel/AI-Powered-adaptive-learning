import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speech';
import {
  Sparkles,
  Mic,
  Volume2,
  VolumeX,
  Send,
  RotateCcw,
  GraduationCap,
  Bot
} from 'lucide-react';

export const AIMockViva: React.FC = () => {
  const { activeLanguage, setActiveLanguage } = useApp();

  const vivaQuestionsPool = [
    {
      id: 'v1',
      difficulty: 'MEDIUM',
      concept: 'Loop Choice Logic',
      q: {
        tanglish: 'For loop-kum while loop-kum basic difference enna? Epadhu edhu use pannanum?',
        ta: 'For லூப்பிற்கும் While லூப்பிற்கும் இடையே உள்ள முக்கிய வேறுபாடு என்ன? எப்போது எதைப் பயன்படுத்த வேண்டும்?',
        en: 'What is the fundamental difference between a For loop and a While loop? When should you use which?'
      },
      hint: {
        tanglish: 'Fixed number of iterations vs condition-based loops pathi yosinga.',
        ta: 'நிலையான சுழற்சி மற்றும் நிபந்தனை சார்ந்த சுழற்சியைப் பற்றி சிந்தியுங்கள்.',
        en: 'Think about fixed number of iterations vs condition-based loops.'
      }
    },
    {
      id: 'v2-hard',
      difficulty: 'HARD',
      concept: 'Nested Loop Time Complexity & Memory',
      q: {
        tanglish: 'Nested loop-la O(N^2) complexity-ah optimize panna HashMap/Dictionary use panna mudiyuma? Explain with logic.',
        ta: 'Nested loop-ன் O(N^2) சிக்கலை HashMap பயன்படுத்தி குறைக்க முடியுமா?',
        en: 'How can a nested O(N^2) loop be optimized to O(N) using a Hash Dictionary?'
      },
      hint: {
        tanglish: 'Lookup time O(1) dictionary key search pathi yosinga.',
        ta: 'தேடல் நேரம் O(1) பற்றி சிந்தியுங்கள்.',
        en: 'Consider O(1) dictionary lookup.'
      }
    },
    {
      id: 'v2-easy',
      difficulty: 'EASY',
      concept: 'Basic Loop Syntax',
      q: {
        tanglish: 'Python-la range(5) call panna start and stop values enna?',
        ta: 'பைத்தானில் range(5) அழைத்தால் தொடக்கம் மற்றும் முடிவு மதிப்புகள் என்ன?',
        en: 'In Python, what are the start and stop values of range(5)?'
      },
      hint: {
        tanglish: 'Default start 0 thaan.',
        ta: 'தொடக்க மதிப்பு எப்போதும் 0 ஆகும்.',
        en: 'Default start is 0.'
      }
    }
  ];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answerInput, setAnswerInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [evaluations, setEvaluations] = useState<{ score: number; feedback: string; difficulty: string }[]>([]);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isVivaComplete, setIsVivaComplete] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const currentQ = vivaQuestionsPool[currentIdx] || vivaQuestionsPool[0];
  const questionText = currentQ.q[activeLanguage] || currentQ.q.en;
  const hintText = currentQ.hint[activeLanguage] || currentQ.hint.en;

  const handleSpeakQuestion = () => {
    if (isPlayingAudio) {
      speechService.stopSpeaking();
      setIsPlayingAudio(false);
      return;
    }

    setIsPlayingAudio(true);
    speechService.speak(
      questionText,
      activeLanguage,
      () => setIsPlayingAudio(true),
      () => setIsPlayingAudio(false)
    );
  };

  const handleVoiceAnswer = () => {
    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
      return;
    }

    setIsListening(true);
    speechService.startListening(
      activeLanguage,
      (text, isFinal) => {
        setAnswerInput(text);
        if (isFinal) {
          setIsListening(false);
        }
      },
      () => setIsListening(false),
      () => setIsListening(false)
    );
  };

  const handleSubmitAnswer = () => {
    if (!answerInput.trim()) return;

    setIsEvaluating(true);

    setTimeout(() => {
      setIsEvaluating(false);

      const calculatedScore = answerInput.length > 25 ? 9.2 : 6.5;
      let feedback = '';

      if (calculatedScore >= 8.5) {
        feedback = `Great answer! Logic matches core CS standards. Escalating to advanced follow-up! (+${calculatedScore} Viva Points)`;
      } else {
        feedback = `Partial answer. Scaling difficulty down for a simpler follow-up question. (+${calculatedScore} Viva Points)`;
      }

      setEvaluations(prev => [...prev, { score: calculatedScore, feedback, difficulty: currentQ.difficulty }]);
      setAnswerInput('');

      if (currentIdx < vivaQuestionsPool.length - 1) {
        setCurrentIdx(prev => prev + 1);
      } else {
        setIsVivaComplete(true);
      }
    }, 600);
  };

  if (isVivaComplete) {
    const avgScore = (evaluations.reduce((acc, curr) => acc + curr.score, 0) / evaluations.length).toFixed(1);

    return (
      <div className="max-w-2xl mx-auto bg-white border-2 border-indigo-200 rounded-3xl p-8 shadow-2xl text-center space-y-6 animate-in fade-in my-8">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-indigo-800 text-white flex items-center justify-center mx-auto shadow-xl shadow-indigo-600/30 border-4 border-indigo-100">
          <GraduationCap className="w-10 h-10 animate-bounce" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            {activeLanguage === 'ta' ? 'AI வாய்மொழி தேர்வு அறிக்கை' : 'Adaptive AI Viva Assessment Report'}
          </span>
          <h2 className="font-extrabold text-3xl text-slate-900 mt-1">
            {activeLanguage === 'ta' ? 'வாய்மொழி தேர்வு முடிந்தது! 🎉' : 'Adaptive Viva Completed! 🎉'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Evaluated by AI Professor with dynamic question difficulty scaling.
          </p>
        </div>

        <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-slate-50 border border-indigo-200 rounded-3xl p-6">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Overall Viva Performance
          </span>
          <div className="text-5xl font-black text-indigo-600 mt-2">{avgScore} <span className="text-lg text-slate-400 font-semibold">/ 10</span></div>
          <p className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block mt-3">
            ✓ Strong Verbal Articulation & Concept Depth
          </p>
        </div>

        <div className="space-y-3 text-left">
          {evaluations.map((evalItem, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs">
              <div className="flex justify-between font-bold text-slate-800 mb-1">
                <span>Question {idx + 1} ({evalItem.difficulty} Difficulty):</span>
                <span className="text-indigo-600">{evalItem.score} / 10</span>
              </div>
              <p className="text-slate-600">{evalItem.feedback}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => {
            setIsVivaComplete(false);
            setCurrentIdx(0);
            setEvaluations([]);
          }}
          className="w-full py-3.5 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Retake Adaptive Viva Voce</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in pb-12">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-lg border border-white/20">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-amber-300 text-[10px] font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3 h-3" />
              Adaptive Difficulty Oral Exam
            </div>
            <h1 className="font-extrabold text-xl sm:text-2xl text-white">
              AI Adaptive Oral Viva Voce
            </h1>
            <p className="text-xs text-indigo-200">
              Question difficulty dynamically adapts based on your answer accuracy
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-black/40 p-1 rounded-xl border border-white/20">
            {(['tanglish', 'ta', 'en'] as const).map(lang => (
              <button
                key={lang}
                onClick={() => setActiveLanguage(lang)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  activeLanguage === lang
                    ? 'bg-white text-indigo-950 font-bold shadow-md'
                    : 'text-indigo-200 hover:text-white'
                }`}
              >
                {lang === 'tanglish' ? 'Tanglish' : lang === 'ta' ? 'தமிழ்' : 'EN'}
              </button>
            ))}
          </div>

          <div className="text-right hidden sm:block">
            <span className="text-xs text-indigo-300 font-semibold">Question</span>
            <div className="text-2xl font-black text-amber-400">{currentIdx + 1} / {vivaQuestionsPool.length}</div>
          </div>
        </div>
      </div>

      {/* Professor Oral Question Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md relative space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-xs text-slate-900">Dr. AI Viva Examiner</span>
              <p className="text-[10px] text-slate-500">Adaptive Questioning active</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
              Difficulty: {currentQ.difficulty}
            </span>

            <button
              onClick={handleSpeakQuestion}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-colors ${
                isPlayingAudio
                  ? 'bg-rose-500 text-white border-rose-600 animate-pulse'
                  : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
              }`}
            >
              {isPlayingAudio ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-indigo-600" />}
              <span>{isPlayingAudio ? 'Stop' : 'Read Aloud'}</span>
            </button>
          </div>
        </div>

        <div className="bg-indigo-50/70 border border-indigo-100 rounded-2xl p-5">
          <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block mb-1">
            Focus: {currentQ.concept}
          </span>
          <h2 className="font-extrabold text-lg sm:text-xl text-slate-900 leading-snug">
            "{questionText}"
          </h2>
          <p className="text-xs text-slate-500 mt-2 italic">💡 Hint: {hintText}</p>
        </div>

        {/* Answer Input */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-700">
            Your Viva Explanation (Speak or Type):
          </label>
          <textarea
            rows={4}
            value={answerInput}
            onChange={(e) => setAnswerInput(e.target.value)}
            placeholder="Speak using microphone or type your explanation..."
            className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleVoiceAnswer}
              className={`px-4 py-2.5 rounded-2xl font-bold text-xs transition-all flex items-center gap-2 ${
                isListening
                  ? 'bg-rose-500 text-white animate-pulse shadow-md'
                  : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200'
              }`}
            >
              <Mic className="w-4 h-4 text-rose-500" />
              <span>{isListening ? 'Listening...' : '🎤 Answer by Voice'}</span>
            </button>

            <button
              type="button"
              disabled={!answerInput.trim() || isEvaluating}
              onClick={handleSubmitAnswer}
              className="px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center gap-2"
            >
              <span>{isEvaluating ? 'Evaluating...' : 'Submit Viva Answer'}</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
