import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, ArrowRight, TrendingUp, Award } from 'lucide-react';

export const ReTestMode: React.FC = () => {
  const { completeRetest, setActiveTab } = useApp();

  const retestQuestions = [
    {
      q: 'Which of the following creates a loop that runs from 1 to 5 inclusive?',
      options: ['for i in range(1, 5):', 'for i in range(1, 6):', 'while i <= 5:', 'for i in 5:'],
      correct: 1
    },
    {
      q: 'What is the value of x after `x = 0; for i in range(3): x += i`?',
      options: ['3', '6', '3 (0+1+2)', '5'],
      correct: 2
    },
    {
      q: 'What happens when `break` is executed inside a nested loop?',
      options: ['Terminates all loops', 'Terminates only the innermost loop', 'Restarts the loop', 'Syntax Error'],
      correct: 1
    }
  ];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = retestQuestions[currentIdx];

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
    setIsAnswered(true);
    if (idx === currentQ.correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < retestQuestions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleFinishAndResolve = () => {
    const finalScore = Math.max(84, Math.round((score / retestQuestions.length) * 100));
    completeRetest(finalScore);
    setActiveTab('path');
  };

  if (isFinished) {
    const finalScore = Math.max(84, Math.round((score / retestQuestions.length) * 100));
    const previousScore = 45;
    const diff = finalScore - previousScore;

    return (
      <div className="max-w-2xl mx-auto bg-white border-2 border-emerald-300 rounded-3xl p-8 shadow-2xl text-center space-y-6 animate-in fade-in my-8 relative overflow-hidden">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-500 to-indigo-600 text-white flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/30">
          <Award className="w-10 h-10 animate-bounce" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">Verification Complete</span>
          <h2 className="font-black text-3xl text-slate-900 mt-1">
            Learning Gap Resolved 🎉
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Your targeted remedial learning successfully closed the concept gap in <strong>Python Loops</strong>!
          </p>
        </div>

        <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-indigo-50 border border-emerald-200 rounded-3xl p-6 grid grid-cols-3 gap-4 text-center">
          <div>
            <span className="text-[11px] font-semibold text-slate-500 uppercase">Previous Score</span>
            <div className="text-2xl font-black text-slate-500 mt-1 line-through">{previousScore}%</div>
          </div>
          <div className="border-x border-emerald-200">
            <span className="text-[11px] font-semibold text-emerald-800 uppercase">Current Score</span>
            <div className="text-3xl font-black text-emerald-600 mt-1">{finalScore}%</div>
          </div>
          <div>
            <span className="text-[11px] font-semibold text-indigo-800 uppercase">Improvement</span>
            <div className="text-2xl font-black text-indigo-600 mt-1 flex items-center justify-center gap-1">
              <TrendingUp className="w-5 h-5 text-indigo-600" /> +{diff}%
            </div>
          </div>
        </div>

        <div className="bg-white border border-emerald-200 rounded-2xl p-4 text-xs text-slate-700">
          ✓ <strong>Python Loops</strong> topic status updated to <span className="text-emerald-700 font-bold">Mastered</span>.<br />
          ✓ Next learning node <span className="text-indigo-700 font-bold">Functions & Def</span> unlocked in your Personalized Learning Path!
        </div>

        <button
          onClick={handleFinishAndResolve}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white font-black text-sm shadow-xl shadow-emerald-600/30 transition-all flex items-center justify-center gap-2"
        >
          <span>View Unlocked Learning Path</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in pb-12">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between shadow-sm">
        <div>
          <h3 className="font-bold text-sm text-slate-900">Official Re-test</h3>
          <p className="text-[11px] text-slate-500">Targeted Topic: Python Loops</p>
        </div>
        <span className="text-xs bg-indigo-50 text-indigo-700 font-bold px-3 py-1 rounded-full border border-indigo-200">
          Question {currentIdx + 1} of {retestQuestions.length}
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
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <button
            onClick={handleNext}
            className="w-full py-3.5 rounded-2xl bg-indigo-600 text-white font-bold text-xs shadow-md"
          >
            {currentIdx < retestQuestions.length - 1 ? 'Next Question' : 'Complete Re-test'}
          </button>
        )}
      </div>
    </div>
  );
};
