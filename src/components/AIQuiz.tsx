import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { geminiService } from '../services/gemini';
import { speechService } from '../services/speech';
import {
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  Mic,
  AlertTriangle,
  X,
  Bot
} from 'lucide-react';
import type { QuizQuestion, QuestionDifficulty } from '../types';

export const AIQuiz: React.FC = () => {
  const { setActiveTab, activeLanguage } = useApp();

  const [questions] = useState<QuizQuestion[]>(() =>
    geminiService.getAdaptiveQuestions('loops')
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [difficulty, setDifficulty] = useState<QuestionDifficulty>('EASY');
  const [incorrectConcepts, setIncorrectConcepts] = useState<string[]>([]);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);

  const [showVoiceQuestionModal, setShowVoiceQuestionModal] = useState(false);
  const [voiceExplanation, setVoiceExplanation] = useState('');
  const [isVoiceLoading, setIsVoiceLoading] = useState(false);

  const currentQ = questions[currentIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    const isCorrect = index === currentQ.correctAnswer;

    if (isCorrect) {
      setScore(prev => prev + 1);
      if (difficulty === 'EASY') setDifficulty('MEDIUM');
      else if (difficulty === 'MEDIUM') setDifficulty('HARD');
    } else {
      if (difficulty === 'HARD') setDifficulty('MEDIUM');
      else if (difficulty === 'MEDIUM') setDifficulty('EASY');

      if (!incorrectConcepts.includes(currentQ.concept)) {
        setIncorrectConcepts(prev => [...prev, currentQ.concept]);
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsQuizCompleted(true);
    }
  };

  const handleAskAIAboutQuestion = async () => {
    setShowVoiceQuestionModal(true);
    setIsVoiceLoading(true);

    try {
      const explanation = await geminiService.explainQuestion(
        currentQ.question,
        activeLanguage
      );
      setVoiceExplanation(explanation);
      setIsVoiceLoading(false);

      speechService.speak(explanation, activeLanguage);
    } catch (err) {
      console.error(err);
      setVoiceExplanation('Failed to fetch explanation for this question.');
      setIsVoiceLoading(false);
    }
  };

  const handleCompleteQuizAndAnalyze = () => {
    setActiveTab('gaps');
  };

  if (isQuizCompleted) {
    const total = questions.length;
    const percentage = Math.round((score / total) * 100);

    return (
      <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-3xl p-8 shadow-xl text-center space-y-6 animate-in fade-in my-8">
        <div className="w-16 h-16 rounded-3xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto shadow-inner">
          <Sparkles className="w-8 h-8" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">Quiz Completed</span>
          <h2 className="font-extrabold text-2xl text-slate-900 mt-1">Adaptive Performance Analysis</h2>
          <p className="text-xs text-slate-500 mt-1">
            Questions adapted dynamically to your responses.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
          <div className="text-4xl font-black text-slate-900 mb-1">{percentage}%</div>
          <p className="text-xs text-slate-600 font-medium">
            Score: <strong className="text-slate-900">{score}</strong> of {total} questions correct
          </p>

          <div className="flex items-center justify-center gap-2 mt-4">
            {percentage < 60 ? (
              <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full border border-amber-300 flex items-center gap-1">
                <AlertTriangle className="w-4 h-4 text-amber-600" /> Learning Gap Detected in Loops & Functions
              </span>
            ) : (
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-300 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Strong Performance!
              </span>
            )}
          </div>
        </div>

        <button
          onClick={handleCompleteQuizAndAnalyze}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
        >
          <span>View AI Learning Gap Analysis</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in pb-12">
      <div className="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
            {currentIndex + 1}/{questions.length}
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900">Adaptive AI Quiz</h3>
            <p className="text-[11px] text-slate-500">Topic: Python Programming</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-bold ${
              difficulty === 'HARD'
                ? 'bg-purple-100 text-purple-700 border border-purple-300'
                : difficulty === 'MEDIUM'
                ? 'bg-indigo-100 text-indigo-700 border border-indigo-300'
                : 'bg-emerald-100 text-emerald-700 border border-emerald-300'
            }`}
          >
            {difficulty} DIFFICULTY
          </span>

          <button
            onClick={handleAskAIAboutQuestion}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold text-xs border border-indigo-200 transition-colors"
          >
            <Mic className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
            <span>Ask AI about question</span>
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2">
          <span>Concept: {currentQ.concept}</span>
          <span>Adaptive Level: {currentQ.difficulty}</span>
        </div>

        <h2 className="font-extrabold text-lg sm:text-xl text-slate-900 mb-6 leading-snug">
          {currentQ.question}
        </h2>

        <div className="space-y-3 mb-6">
          {currentQ.options.map((option, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQ.correctAnswer;

            let style = 'bg-slate-50 hover:bg-indigo-50/50 border-slate-200 text-slate-800';

            if (isAnswered) {
              if (isCorrect) {
                style = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
              } else if (isSelected) {
                style = 'bg-rose-50 border-rose-400 text-rose-900 font-bold';
              } else {
                style = 'bg-slate-50 border-slate-200 opacity-60';
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-2xl border text-sm font-medium transition-all flex items-center justify-between ${style}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-white border border-slate-300 font-bold text-xs flex items-center justify-center shadow-xs">
                    {letter}
                  </span>
                  <span>{option}</span>
                </div>
                {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-600" />}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="space-y-4 animate-in fade-in">
            <div
              className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                selectedOption === currentQ.correctAnswer
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              <strong className="block mb-1 font-bold">
                {selectedOption === currentQ.correctAnswer ? '✓ Correct Answer!' : '✗ Incorrect'}
              </strong>
              {currentQ.explanation}
            </div>

            <button
              onClick={handleNext}
              className="w-full py-3.5 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center gap-2"
            >
              <span>{currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz & Analyze'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {showVoiceQuestionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900">Tanglish AI Helper</h3>
              </div>
              <button
                onClick={() => {
                  speechService.stopSpeaking();
                  setShowVoiceQuestionModal(false);
                }}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 mb-2">Question Explanation in Tanglish:</p>

            {isVoiceLoading ? (
              <div className="py-6 text-center text-xs text-indigo-600 flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Generating Tanglish explanation...</span>
              </div>
            ) : (
              <div className="bg-indigo-50/60 border border-indigo-100 rounded-2xl p-4 text-xs text-slate-800 leading-relaxed mb-4">
                "{voiceExplanation}"
              </div>
            )}

            <button
              onClick={() => {
                speechService.stopSpeaking();
                setShowVoiceQuestionModal(false);
              }}
              className="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs"
            >
              Got it! Continue Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
