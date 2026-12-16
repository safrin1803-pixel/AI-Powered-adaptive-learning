import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, XCircle, Sparkles, ArrowRight } from 'lucide-react';

export const PracticeMode: React.FC = () => {
  const { completePractice } = useApp();

  const practiceQuestions = [
    {
      q: 'What will `for i in range(2): print(i)` output?',
      options: ['0 and 1', '1 and 2', '0, 1 and 2', '2'],
      correct: 0,
      exp: '`range(2)` produces numbers 0 and 1.'
    },
    {
      q: 'Which keyword skips the current iteration and jumps to the next loop cycle?',
      options: ['stop', 'skip', 'continue', 'pass'],
      correct: 2,
      exp: '`continue` immediately skips the rest of the loop block and starts the next iteration.'
    },
    {
      q: 'True or False: A while loop executes as long as its condition remains True.',
      options: ['True', 'False'],
      correct: 0,
      exp: 'A while loop continuously repeats while the boolean condition evaluates to True.'
    }
  ];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isDone, setIsDone] = useState(false);

  const currentQ = practiceQuestions[currentIdx];

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
    setIsAnswered(true);
    if (idx === currentQ.correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < practiceQuestions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setIsDone(true);
    }
  };

  if (isDone) {
    const accuracy = Math.round((score / practiceQuestions.length) * 100);

    return (
      <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-3xl p-8 shadow-xl text-center space-y-6 animate-in fade-in my-8">
        <div className="w-16 h-16 rounded-3xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto shadow-inner">
          <Sparkles className="w-8 h-8" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600">Practice Completed</span>
          <h2 className="font-extrabold text-2xl text-slate-900 mt-1">Ready for Re-test!</h2>
          <p className="text-xs text-slate-500 mt-1">
            You scored {score} of {practiceQuestions.length} ({accuracy}% accuracy) in practice.
          </p>
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-2xl p-6">
          <p className="text-xs text-slate-700 font-semibold mb-2">
            Your understanding of Python Loops is now clear! Proceed to the official Re-test to resolve your learning gap.
          </p>
        </div>

        <button
          onClick={completePractice}
          className="w-full py-3.5 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
        >
          <span>Start Re-test Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in pb-12">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between shadow-sm">
        <div>
          <h3 className="font-bold text-sm text-slate-900">Practice Time</h3>
          <p className="text-[11px] text-slate-500">Question {currentIdx + 1} of {practiceQuestions.length}</p>
        </div>
        <span className="text-xs bg-amber-50 text-amber-800 font-bold px-3 py-1 rounded-full border border-amber-200">
          Remedial Practice
        </span>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md">
        <h2 className="font-bold text-lg text-slate-900 mb-6">{currentQ.q}</h2>

        <div className="space-y-3 mb-6">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOpt === idx;
            const isCorrect = idx === currentQ.correct;

            let style = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-indigo-50/40';
            if (isAnswered) {
              if (isCorrect) style = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
              else if (isSelected) style = 'bg-rose-50 border-rose-400 text-rose-900 font-bold';
              else style = 'bg-slate-50 border-slate-200 opacity-60';
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleSelect(idx)}
                className={`w-full text-left p-4 rounded-2xl border text-xs sm:text-sm font-medium transition-all flex items-center justify-between ${style}`}
              >
                <span>{opt}</span>
                {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-600" />}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="space-y-4 animate-in fade-in">
            <p className="text-xs bg-indigo-50 border border-indigo-100 text-indigo-900 p-3 rounded-xl">
              <strong>Explanation:</strong> {currentQ.exp}
            </p>
            <button
              onClick={handleNext}
              className="w-full py-3 rounded-2xl bg-indigo-600 text-white font-bold text-xs shadow-md"
            >
              Next Question
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
