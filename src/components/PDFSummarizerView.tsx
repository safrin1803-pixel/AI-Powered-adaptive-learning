import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { geminiService } from '../services/gemini';
import { extractTextFromDocument } from '../services/pdfExtractor';
import {
  FileText,
  UploadCloud,
  Sparkles,
  MessageSquare,
  Send,
  CheckCircle2,
  HelpCircle,
  BookOpen,
  Bot,
  Layers,
  FileCode
} from 'lucide-react';
import type { PDFDocument, PDFChatMessage } from '../types';

export const PDFSummarizerView: React.FC = () => {
  const { activeLanguage, addToast } = useApp();
  const [isUploading, setIsUploading] = useState(false);
  const [activeViewTab, setActiveViewTab] = useState<'summary' | 'text'>('summary');
  const [docStats, setDocStats] = useState<{ pages: number; words: number }>({ pages: 4, words: 850 });
  const [pdfDoc, setPdfDoc] = useState<PDFDocument | null>({
    id: 'pdf-sample-1',
    fileName: 'Data_Structures_Lecture_Notes.pdf',
    fileSize: '2.4 MB',
    uploadedAt: 'Today',
    executiveSummary: 'This lecture document covers foundational computer science structures: Arrays, Stacks, Queues, and Binary Search Trees. It details LIFO vs FIFO execution semantics, Big-O computational bounds, and memory management strategies.',
    importantConcepts: [
      'Stack LIFO semantics & system call stack execution',
      'Queue FIFO execution in OS process scheduling',
      'Array contiguous memory vs dynamic LinkedList pointers',
      'Binary Search Tree balancing & logarithmic search'
    ],
    keyDefinitions: [
      { term: 'LIFO (Last In First Out)', definition: 'The core execution rule governing stack memory structures, where the most recently pushed item is popped first.' },
      { term: 'FIFO (First In First Out)', definition: 'The queuing principle where the earliest queued request is dequeued first, avoiding task starvation.' }
    ],
    formulas: [
      'Binary Search Time Complexity: O(log N)',
      'Stack Push / Pop Operation: O(1) Constant Time',
      'Unbalanced BST Worst Case: O(N)'
    ],
    examPoints: [
      'Compare Stack vs Queue with real-world operating system memory allocation examples.',
      'Derive worst-case vs best-case search complexity for BSTs.',
      'Explain how function recursion utilizes the system call stack.'
    ],
    shortNotes: [
      'Document loaded and indexed for intelligent analysis.',
      'Extracted key definitions, complexity formulas, and exam highlights.',
      'Ready for interactive Q&A in Chat with PDF.'
    ],
    generatedQuestions: [
      'What is the difference between LIFO and FIFO memory access?',
      'Why is array index lookup faster than linked list traversal?',
      'How does recursion use the system call stack?'
    ],
    extractedText: 'Data Structures Lecture Notes\n\nChapter 1: Stacks and Queues\nA stack is a linear data structure following the LIFO (Last In First Out) principle. Common operations include Push (inserting an element) and Pop (removing the most recent element). Stacks are widely used in call stack frames, syntax parsing, and undo operations.\n\nA queue is a linear structure following FIFO (First In First Out). Elements are enqueued at the rear and dequeued from the front. Used in OS CPU scheduling, printer buffers, and breadth-first search.\n\nChapter 2: Arrays vs Linked Lists\nArrays store elements in contiguous memory locations, enabling O(1) random indexing. Linked lists store elements in scattered nodes with pointers, enabling O(1) dynamic insertions and deletions.\n\nChapter 3: Binary Trees and Search Complexity\nA Binary Search Tree maintains keys in sorted order where left child < parent < right child. Search complexity is O(log N) in balanced trees, degrading to O(N) in skewed trees.'
  });

  const [chatMessages, setChatMessages] = useState<PDFChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Vanakkam! 👋 Ungal PDF document upload aachi. PDF pathi enna question venum naalum kekkalaam! (e.g. "Summarize this PDF", "Explain formulas", or "Give exam questions")',
      timestamp: 'Just now'
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    addToast('Processing Document...', `Extracting text from ${file.name}...`, 'info');

    try {
      const extracted = await extractTextFromDocument(file);
      setDocStats({ pages: extracted.pageCount, words: extracted.wordCount });

      const summary = await geminiService.summarizePDF(file.name, extracted.extractedText, activeLanguage);
      setPdfDoc({
        ...summary,
        fileSize: extracted.fileSize,
        extractedText: extracted.extractedText
      });

      setChatMessages([
        {
          id: `welcome-${Date.now()}`,
          sender: 'ai',
          text: activeLanguage === 'ta'
            ? `வணக்கம்! உங்கள் ஆவணம் "${file.name}" (${extracted.pageCount} பக்கங்கள், ${extracted.wordCount} சொற்கள்) வெற்றிகரமாக பகுப்பாய்வு செய்யப்பட்டது. ஆவணம் தொடர்பான உங்கள் கேள்விகளைக் கேட்கலாம்!`
            : activeLanguage === 'tanglish'
            ? `Vanakkam! Unga document "${file.name}" (${extracted.pageCount} pages, ${extracted.wordCount} words) upload aagi parse aagirukku! Indha document pathi enna question venum naalum kelunga!`
            : `Hello! Your document "${file.name}" (${extracted.pageCount} pages, ${extracted.wordCount} words) was successfully parsed and analyzed. Ask any question about this document!`,
          timestamp: 'Just now'
        }
      ]);
      addToast('Document Analyzed! 🎉', `${file.name} parsed (${extracted.pageCount} pages, ${extracted.wordCount} words).`, 'success');
    } catch (err) {
      console.error('File parsing error:', err);
      addToast('Upload Error', 'Could not read document contents. Please check file format.', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSelectSamplePDF = async (sampleType: string) => {
    setIsUploading(true);
    let name = 'Data_Structures_Lecture_Notes.pdf';
    let text = 'Data Structures Lecture Notes covering Stacks, Queues, Binary Trees, and Big-O Time Complexity. Stacks follow LIFO semantics. Queues follow FIFO semantics. Arrays allow O(1) random indexing.';

    if (sampleType === 'ml') {
      name = 'Machine_Learning_Supervised_Notes.pdf';
      text = 'Supervised Machine Learning covering Classification, Logistic Regression, Decision Trees, Confusion Matrix, Precision, and Recall. Precision measures exactness TP/(TP+FP). Recall measures completeness TP/(TP+FN).';
    } else if (sampleType === 'dbms') {
      name = 'DBMS_SQL_Joins_Normalization.pdf';
      text = 'Relational Database Management Systems covering INNER JOIN, LEFT JOIN, Foreign Keys, 1NF, 2NF, and 3NF Normalization. ACID properties guarantee Atomicity, Consistency, Isolation, and Durability.';
    } else if (sampleType === 'genai') {
      name = 'Generative_AI_Transformers.pdf';
      text = 'Generative AI and Large Language Models covering Transformer Self-Attention Q K V vectors, Softmax scaling, and Prompt Engineering. Multi-head attention captures parallel token context.';
    }

    const summary = await geminiService.summarizePDF(name, text, activeLanguage);
    setPdfDoc(summary);
    setDocStats({ pages: 3, words: text.split(/\s+/).length });
    setIsUploading(false);
    addToast('Document Loaded!', `${name} analyzed.`, 'info');
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim() || !pdfDoc) return;

    const userMsg: PDFChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: inputQuery,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    const promptText = inputQuery;
    setInputQuery('');
    setIsThinking(true);

    const aiAnswer = await geminiService.chatWithPDF(pdfDoc.extractedText, promptText, activeLanguage);
    const aiMsg: PDFChatMessage = {
      id: `ai-${Date.now()}`,
      sender: 'ai',
      text: aiAnswer,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, aiMsg]);
    setIsThinking(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 text-white flex items-center justify-center shadow-lg border border-white/20">
            <FileText className="w-7 h-7" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-purple-200 text-[10px] font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3 h-3 text-amber-300" />
              Smart Document Reader
            </div>
            <h1 className="font-extrabold text-2xl text-white">PDF Smart Summarizer & Chat</h1>
            <p className="text-xs text-purple-200">
              Upload study material PDFs or select sample documents to generate summaries & ask questions
            </p>
          </div>
        </div>

        <label className="cursor-pointer px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2">
          <UploadCloud className="w-4 h-4" />
          <span>{isUploading ? 'Extracting Text...' : 'Upload PDF Document'}</span>
          <input type="file" accept=".pdf,.txt,.md,.doc,.docx" onChange={handleFileUpload} className="hidden" />
        </label>
      </div>

      {/* Sample PDF Document Selector Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold shadow-xs">
        <span className="text-slate-500 text-[11px] uppercase tracking-wider">Quick Sample Documents:</span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleSelectSamplePDF('ds')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 transition-colors"
          >
            📄 Data Structures PDF
          </button>
          <button
            onClick={() => handleSelectSamplePDF('ml')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 transition-colors"
          >
            🤖 Machine Learning PDF
          </button>
          <button
            onClick={() => handleSelectSamplePDF('dbms')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 transition-colors"
          >
            🗄️ DBMS & SQL PDF
          </button>
          <button
            onClick={() => handleSelectSamplePDF('genai')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 transition-colors"
          >
            🧠 Generative AI PDF
          </button>
        </div>
      </div>

      {pdfDoc ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: PDF Summary Breakdown */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* View Mode Toggle & Document Stats Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-2.5 shadow-xs">
              <div className="flex items-center bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setActiveViewTab('summary')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeViewTab === 'summary'
                      ? 'bg-white text-indigo-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>AI Structured Summary</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveViewTab('text')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeViewTab === 'text'
                      ? 'bg-white text-indigo-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span>Extracted Document Text</span>
                </button>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-500 font-semibold px-2">
                <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md border border-indigo-100">
                  {docStats.pages} Page{docStats.pages > 1 ? 's' : ''}
                </span>
                <span className="bg-purple-50 text-purple-700 px-2 py-0.5 rounded-md border border-purple-100">
                  {docStats.words} Words
                </span>
                <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                  {pdfDoc.fileSize}
                </span>
              </div>
            </div>

            {activeViewTab === 'text' ? (
              /* Raw Extracted Document Text Viewer */
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-indigo-600" />
                    <span>Raw Parsed Text Content</span>
                  </h3>
                  <span className="text-[11px] text-slate-400">Exact content read by AI</span>
                </div>
                <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl text-xs font-mono max-h-[500px] overflow-y-auto leading-relaxed whitespace-pre-wrap select-text selection:bg-indigo-500 selection:text-white">
                  {pdfDoc.extractedText || 'No text extracted from this document.'}
                </div>
              </div>
            ) : (
              /* Executive Summary Card & Concepts */
              <>
                <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4 animate-in fade-in">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-indigo-600" />
                      <h2 className="font-extrabold text-base text-slate-900">{pdfDoc.fileName}</h2>
                    </div>
                    <span className="text-xs text-slate-400 font-medium">{pdfDoc.fileSize}</span>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">
                      Executive AI Summary
                    </span>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">
                      {pdfDoc.executiveSummary}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-2">
                      Key Concepts Extracted
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {pdfDoc.importantConcepts.map((c, idx) => (
                        <div key={idx} className="bg-indigo-50/70 border border-indigo-100 rounded-2xl p-3 text-xs text-indigo-950 font-medium flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                          <span>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Definitions & Exam Points */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                    <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2 mb-3">
                      <BookOpen className="w-4 h-4 text-purple-600" /> Key Definitions
                    </h3>
                    <div className="space-y-2">
                      {pdfDoc.keyDefinitions.map((d, idx) => (
                        <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs">
                          <span className="font-bold text-purple-700 block">{d.term}</span>
                          <span className="text-slate-600">{d.definition}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                    <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2 mb-3">
                      <HelpCircle className="w-4 h-4 text-amber-500" /> Exam Highlights
                    </h3>
                    <ul className="space-y-2">
                      {pdfDoc.examPoints.map((ep, idx) => (
                        <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                          <span>{ep}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right 1 Col: Chat with PDF */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col h-[520px]">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4 flex-shrink-0">
              <MessageSquare className="w-5 h-5 text-indigo-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">Chat with PDF</h3>
                <p className="text-[10px] text-slate-500">Ask any question about this document</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {chatMessages.map(m => (
                <div key={m.id} className={`flex items-start gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {m.sender === 'ai' && (
                    <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 text-xs">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div className={`p-3 rounded-2xl text-xs max-w-[85%] leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-indigo-600 text-white font-medium rounded-tr-xs'
                      : 'bg-slate-100 border border-slate-200 text-slate-800 rounded-tl-xs'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isThinking && (
                <div className="text-xs text-slate-400 italic flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 animate-spin text-indigo-600" /> AI reading PDF...
                </div>
              )}
            </div>

            {/* Suggested Quick Prompts */}
            <div className="flex flex-wrap gap-1 mb-2 pt-2 border-t border-slate-100">
              {(pdfDoc.generatedQuestions && pdfDoc.generatedQuestions.length > 0
                ? pdfDoc.generatedQuestions.slice(0, 3)
                : [
                    'Summarize the core methodology',
                    'Explain key definitions in Tanglish',
                    'Give 3 exam questions from this document'
                  ]
              ).map((suggestion, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setInputQuery(suggestion)}
                  className="px-2 py-0.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[10px] font-semibold transition-colors truncate max-w-full"
                  title={suggestion}
                >
                  💬 {suggestion}
                </button>
              ))}
            </div>

            <form onSubmit={handleSendChat} className="pt-2 flex items-center gap-2 flex-shrink-0">
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Ask PDF... (e.g. Explain page 2)"
                className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim()}
                className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold transition-all shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
};
