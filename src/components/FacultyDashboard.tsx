import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { geminiService } from '../services/gemini';
import { adaptiveEngine } from '../services/adaptiveEngine';
import {
  Users,
  Send,
  Search,
  ShieldCheck,
  PlusCircle,
  Download,
  Bot,
  Grid
} from 'lucide-react';
import type { ClassStudentData } from '../types';

export const FacultyDashboard: React.FC = () => {
  const { profile, addToast } = useApp();

  const [students] = useState<ClassStudentData[]>([
    {
      id: 's1',
      name: 'Safrin Nisha',
      rollNo: '21AI045',
      progress: 84,
      weakConcept: 'None (Loops Resolved)',
      lastActive: '10 mins ago',
      status: 'On Track',
      topicScores: { Stack: 82, Queue: 76, Trees: 91, Graph: 88, DBMS: 84 }
    },
    {
      id: 's2',
      name: 'Ananya R',
      rollNo: '21AI012',
      progress: 45,
      weakConcept: 'DBMS / Normalization',
      lastActive: '1 hour ago',
      status: 'Needs Help',
      topicScores: { Stack: 42, Queue: 61, Trees: 55, Graph: 48, DBMS: 45 }
    },
    {
      id: 's3',
      name: 'Karthik S',
      rollNo: '21AI088',
      progress: 92,
      weakConcept: 'None',
      lastActive: '2 mins ago',
      status: 'Top Performer',
      topicScores: { Stack: 90, Queue: 88, Trees: 94, Graph: 92, DBMS: 95 }
    },
    {
      id: 's4',
      name: 'Priyadharshini M',
      rollNo: '21AI104',
      progress: 50,
      weakConcept: 'Functions & Def',
      lastActive: 'Yesterday',
      status: 'Needs Help',
      topicScores: { Stack: 55, Queue: 58, Trees: 48, Graph: 52, DBMS: 50 }
    },
    {
      id: 's5',
      name: 'Vignesh K',
      rollNo: '21AI142',
      progress: 78,
      weakConcept: 'Lists Slicing',
      lastActive: '3 hours ago',
      status: 'On Track',
      topicScores: { Stack: 75, Queue: 80, Trees: 78, Graph: 76, DBMS: 82 }
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [copilotInput, setCopilotInput] = useState('');
  const [copilotMessages, setCopilotMessages] = useState<{ sender: 'faculty' | 'ai'; text: string }[]>([
    {
      sender: 'ai',
      text: 'Vanakkam Dr. Rajesh Kumar! 🎓 I am your Faculty AI Copilot. Ask me anything about class performance (e.g. "Why is my class performing poorly in DBMS?").'
    }
  ]);

  const handleSendCopilotQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!copilotInput.trim()) return;

    const userQ = copilotInput;
    setCopilotMessages(prev => [...prev, { sender: 'faculty', text: userQ }]);
    setCopilotInput('');

    setTimeout(() => {
      const response = geminiService.queryFacultyCopilot(userQ, students);
      setCopilotMessages(prev => [...prev, { sender: 'ai', text: response }]);
    }, 400);
  };

  const handlePushRemedialAssignment = () => {
    addToast('Remedial Broadcast Active! 🚀', 'AI Reteaching module on DBMS Normalization & Loops pushed to struggling students.', 'success');
  };

  const handleCreateCustomQuiz = () => {
    addToast('AI Quiz Created! 📝', 'Targeted 5-question evaluation assigned to Section A.', 'info');
  };

  const handleExportReport = () => {
    const csvContent = "data:text/csv;charset=utf-8,"
      + "Roll No,Name,Progress,Status,Weak Concept\n"
      + students.map(e => `${e.rollNo},${e.name},${e.progress}%,${e.status},${e.weakConcept}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Class_Learning_Gap_Report.csv");
    document.body.appendChild(link);
    link.click();
    addToast('Report Exported', 'Class diagnostic CSV downloaded.', 'success');
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.rollNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in pb-12">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold mb-2 border border-amber-400/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Dedicated Faculty Command Center & AI Analytics</span>
          </div>
          <h1 className="font-extrabold text-2xl sm:text-3xl text-white">
            Welcome, {profile.name}! 👩‍🏫
          </h1>
          <p className="text-xs sm:text-sm text-purple-200 mt-1 max-w-xl">
            {profile.course} | Department Analytics & AI Learning Gap Heatmap
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 relative z-10">
          <button
            onClick={handlePushRemedialAssignment}
            className="px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Broadcast Remedial Module</span>
          </button>
          <button
            onClick={handleCreateCustomQuiz}
            className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Create AI Quiz</span>
          </button>
          <button
            onClick={handleExportReport}
            className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* FACULTY AI COPILOT SECTION */}
      <div className="bg-slate-900 border border-purple-500/30 rounded-3xl p-6 text-white shadow-xl space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <Bot className="w-6 h-6 text-purple-400" />
          <div>
            <h2 className="font-extrabold text-base text-white">Faculty AI Copilot</h2>
            <p className="text-xs text-indigo-300">Ask conversational queries regarding class statistics & gap rationale</p>
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 max-h-48 overflow-y-auto space-y-3 text-xs">
          {copilotMessages.map((m, idx) => (
            <div key={idx} className={`p-3 rounded-2xl ${m.sender === 'ai' ? 'bg-purple-950/60 border border-purple-500/30 text-purple-200' : 'bg-indigo-600 text-white font-medium text-right'}`}>
              <span className="font-bold block mb-1">{m.sender === 'ai' ? '🤖 AI Copilot:' : '👩‍🏫 You:'}</span>
              <p className="whitespace-pre-line leading-relaxed">{m.text}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSendCopilotQuery} className="flex items-center gap-2">
          <input
            type="text"
            value={copilotInput}
            onChange={(e) => setCopilotInput(e.target.value)}
            placeholder='Ask AI Copilot... (e.g. "Why is my class performing poorly in DBMS?")'
            className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* INTERACTIVE CLASS HEATMAP GRID (Students x Topics) */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
            <Grid className="w-5 h-5 text-indigo-600" />
            <span>Class Learning Gap Heatmap (Students × Topics)</span>
          </h2>
          <span className="text-xs text-slate-400 font-semibold">Green &gt;80% | Yellow 50-79% | Red &lt;50%</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-center border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold text-[11px] uppercase">
                <th className="p-3 text-left">Student</th>
                <th className="p-3">Stack</th>
                <th className="p-3">Queue</th>
                <th className="p-3">Trees</th>
                <th className="p-3">Graph</th>
                <th className="p-3">DBMS</th>
                <th className="p-3">Overall</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map(s => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="p-3 text-left font-bold text-slate-900">{s.name} ({s.rollNo})</td>
                  {['Stack', 'Queue', 'Trees', 'Graph', 'DBMS'].map(t => {
                    const val = s.topicScores?.[t] || 70;
                    const bg = val >= 80 ? 'bg-emerald-100 text-emerald-800' : val >= 50 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800 font-bold animate-pulse';
                    return (
                      <td key={t} className="p-3">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${bg}`}>
                          {val}%
                        </span>
                      </td>
                    );
                  })}
                  <td className="p-3 font-extrabold text-indigo-600">{s.progress}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Roster Table */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600" />
              <span>At-Risk Classification & Roster</span>
            </h3>
            <p className="text-xs text-slate-500">Includes root-cause risk rationale</p>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search student..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-1.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px]">
                <th className="p-3">Student</th>
                <th className="p-3">Roll No</th>
                <th className="p-3">Progress</th>
                <th className="p-3">Weak Topic</th>
                <th className="p-3">Risk Rationale</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => {
                const risk = adaptiveEngine.classifyRiskLevel(student);

                return (
                  <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3 font-bold text-slate-900">{student.name}</td>
                    <td className="p-3 text-slate-500 font-mono">{student.rollNo}</td>
                    <td className="p-3 font-bold text-indigo-600">{student.progress}%</td>
                    <td className="p-3 font-semibold text-amber-700">{student.weakConcept}</td>
                    <td className="p-3 text-slate-600 max-w-xs">{risk.rationale}</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => addToast('Remedial Broadcast', `AI Reteaching assigned to ${student.name}.`, 'info')}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${
                          risk.category === 'At Risk'
                            ? 'bg-rose-600 text-white shadow-md'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {risk.category === 'At Risk' ? '⚠️ Assign Remedial' : risk.category}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
