import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { geminiService } from '../services/gemini';
import {
  BookOpen,
  Sparkles,
  Bookmark,
  Download,
  RefreshCcw,
  CheckCircle2,
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import type { QuestionDifficulty, StudyNote } from '../types';

export const StudyNotesView: React.FC = () => {
  const { selectedSubject, activeLanguage, addToast, setSavedNotes } = useApp();
  const [selectedTopicTitle, setSelectedTopicTitle] = useState(selectedSubject.topics[0]?.title || 'Loops');
  const [difficulty, setDifficulty] = useState<QuestionDifficulty>('MEDIUM');
  const [isLoading, setIsLoading] = useState(false);
  const [currentNote, setCurrentNote] = useState<StudyNote | null>(null);

  const handleGenerateNotes = async () => {
    setIsLoading(true);
    try {
      const notesData = await geminiService.generateStudyNotes(
        selectedSubject.name,
        selectedTopicTitle,
        activeLanguage,
        difficulty
      );

      const newNote: StudyNote = {
        id: `note-${Date.now()}`,
        subjectId: selectedSubject.id,
        subjectName: selectedSubject.name,
        topicId: `topic-${selectedTopicTitle.toLowerCase().replace(/\s+/g, '-')}`,
        topicTitle: selectedTopicTitle,
        language: activeLanguage,
        difficulty,
        shortNotes: notesData.shortNotes,
        detailedNotes: notesData.detailedNotes,
        definitions: notesData.definitions,
        keyConcepts: notesData.keyConcepts,
        examples: notesData.examples,
        formulas: notesData.formulas,
        examPoints: notesData.examPoints,
        commonMistakes: notesData.commonMistakes,
        interviewQuestions: notesData.interviewQuestions,
        quickRevision: notesData.quickRevision,
        savedAt: new Date().toLocaleDateString()
      };

      setCurrentNote(newNote);
      setIsLoading(false);
      addToast('Notes Generated!', `AI study notes generated for ${selectedTopicTitle}.`, 'success');
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  const handleSaveNote = () => {
    if (!currentNote) return;
    setSavedNotes((prev: StudyNote[]) => [...prev, currentNote]);
    addToast('Note Saved! 💾', `${currentNote.topicTitle} study notes saved to your notebook.`, 'success');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-lg border border-white/20">
            <BookOpen className="w-7 h-7" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-indigo-200 text-[10px] font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3 h-3 text-amber-300" />
              AI Study Notes Generator
            </div>
            <h1 className="font-extrabold text-2xl text-white">Smart Academic Study Notes</h1>
            <p className="text-xs text-indigo-200">
              Generate structured notes, definitions, formulas & exam points in Tanglish/Tamil/English
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={handleGenerateNotes}
            disabled={isLoading}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-xs shadow-lg shadow-indigo-500/30 transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? <RefreshCcw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-300" />}
            <span>{isLoading ? 'Generating Notes...' : 'Generate Notes'}</span>
          </button>
        </div>
      </div>

      {/* Control Panel */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-2">Select Topic:</label>
          <select
            value={selectedTopicTitle}
            onChange={(e) => setSelectedTopicTitle(e.target.value)}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {selectedSubject.topics.map((t: any) => (
              <option key={t.id} value={t.title}>{t.title}</option>
            ))}
            <option value="Transformer Self-Attention">Transformer Self-Attention</option>
            <option value="SQL Joins & Normalization">SQL Joins & Normalization</option>
            <option value="Stack Operations & LIFO">Stack Operations & LIFO</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-2">Note Depth / Difficulty:</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as QuestionDifficulty)}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="EASY">Beginner (Quick Summary)</option>
            <option value="MEDIUM">Intermediate (Standard Academic Notes)</option>
            <option value="HARD">Advanced (Deep Exam & Interview Notes)</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            onClick={handleGenerateNotes}
            disabled={isLoading}
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <RefreshCcw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Regenerate Fresh Notes</span>
          </button>
        </div>
      </div>

      {/* Main Study Note Display */}
      {currentNote ? (
        <div className="space-y-6">
          {/* Note Quick Modifier Options */}
          <div className="flex flex-wrap items-center gap-2 bg-white border border-slate-200 rounded-2xl p-3 shadow-xs">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mr-2">Quick AI Actions:</span>
            <button
              onClick={() => handleGenerateNotes()}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
            >
              🔄 Simplify
            </button>
            <button
              onClick={() => handleGenerateNotes()}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
            >
              ✂️ Make it Shorter
            </button>
            <button
              onClick={() => handleGenerateNotes()}
              className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-semibold transition-colors"
            >
              💬 Explain in Tanglish
            </button>
            <button
              onClick={() => handleGenerateNotes()}
              className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs font-semibold transition-colors"
            >
              தமிழ் Explain in Tamil
            </button>
            <button
              onClick={() => handleGenerateNotes()}
              className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold transition-colors"
            >
              💡 Explain with Example
            </button>
          </div>

          {/* Note Top Actions */}
          <div className="flex items-center justify-between bg-indigo-50 border border-indigo-200 rounded-2xl p-4">
            <div>
              <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider">
                {currentNote.subjectName} • {currentNote.topicTitle}
              </span>
              <p className="text-[11px] text-slate-500 mt-0.5">Generated in {currentNote.language.toUpperCase()} ({currentNote.difficulty} level)</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleSaveNote}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Bookmark className="w-3.5 h-3.5" /> Save Note
              </button>
              <button
                onClick={() => {
                  const blob = new Blob([currentNote.detailedNotes], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${currentNote.topicTitle}_StudyNotes.txt`;
                  a.click();
                }}
                className="px-3 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Export TXT
              </button>
            </div>
          </div>

          {/* Quick Summary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Key Exam Points
              </h3>
              <ul className="space-y-2">
                {currentNote.examPoints.map((pt, idx) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 text-rose-500" /> Common Mistakes to Avoid
              </h3>
              <ul className="space-y-2">
                {currentNote.commonMistakes.map((m, idx) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Detailed Markdown Notes */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="prose max-w-none text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
              {currentNote.detailedNotes}
            </div>
          </div>

          {/* Key Definitions & Formulas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2 mb-3">
                <BookOpen className="w-4 h-4 text-indigo-600" /> Important Definitions
              </h3>
              <div className="space-y-3">
                {currentNote.definitions.map((def, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs">
                    <span className="font-bold text-indigo-700 block mb-0.5">{def.term}</span>
                    <p className="text-slate-600">{def.definition}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2 mb-3">
                <HelpCircle className="w-4 h-4 text-purple-600" /> Interview Questions
              </h3>
              <div className="space-y-2">
                {currentNote.interviewQuestions.map((q, idx) => (
                  <div key={idx} className="bg-purple-50 border border-purple-100 rounded-2xl p-3 text-xs text-purple-950 font-medium">
                    ❓ {q}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-4 shadow-sm">
          <BookOpen className="w-12 h-12 text-indigo-400 mx-auto" />
          <h3 className="font-bold text-lg text-slate-800">No Study Notes Generated Yet</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Select a topic and click "Generate Notes" above to create structured AI academic study notes.
          </p>
          <button
            onClick={handleGenerateNotes}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-2xl shadow-md shadow-indigo-600/20 transition-all inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300" /> Generate Initial Notes
          </button>
        </div>
      )}
    </div>
  );
};
