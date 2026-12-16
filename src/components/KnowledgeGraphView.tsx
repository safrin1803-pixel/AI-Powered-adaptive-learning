import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  GitFork,
  Sparkles,
  ArrowRight,
  Info
} from 'lucide-react';
import type { KnowledgeGraphNode } from '../types';

export const KnowledgeGraphView: React.FC = () => {
  const { startRemedialLearning } = useApp();
  const [selectedNode, setSelectedNode] = useState<KnowledgeGraphNode | null>(null);

  const graphNodes: KnowledgeGraphNode[] = [
    {
      id: 'n1',
      label: 'Variables & Data Types',
      category: 'Fundamentals',
      status: 'mastered',
      mastery: 100,
      prerequisites: [],
      dependents: ['Loops', 'Functions'],
      recommendedOrder: 1
    },
    {
      id: 'n2',
      label: 'Control Flow (If/Else)',
      category: 'Logic',
      status: 'mastered',
      mastery: 90,
      prerequisites: ['Variables & Data Types'],
      dependents: ['Loops'],
      recommendedOrder: 2
    },
    {
      id: 'n3',
      label: 'Loops (For & While)',
      category: 'Iteration',
      status: 'needs-improvement',
      mastery: 45,
      prerequisites: ['Variables & Data Types', 'Control Flow'],
      dependents: ['Functions', 'Stack Operations'],
      recommendedOrder: 3
    },
    {
      id: 'n4',
      label: 'Functions & Def',
      category: 'Modular Code',
      status: 'needs-improvement',
      mastery: 52,
      prerequisites: ['Loops'],
      dependents: ['Recursion', 'OOP'],
      recommendedOrder: 4
    },
    {
      id: 'n5',
      label: 'Stack & Queue Operations',
      category: 'Data Structures',
      status: 'needs-improvement',
      mastery: 42,
      prerequisites: ['Loops'],
      dependents: ['Trees & Graphs'],
      recommendedOrder: 5
    },
    {
      id: 'n6',
      label: 'Vector Embeddings & Dot-Product',
      category: 'AI Prerequisites',
      status: 'completed',
      mastery: 85,
      prerequisites: [],
      dependents: ['Transformer Self-Attention'],
      recommendedOrder: 6
    },
    {
      id: 'n7',
      label: 'Transformer Self-Attention',
      category: 'Deep Learning',
      status: 'needs-improvement',
      mastery: 51,
      prerequisites: ['Vector Embeddings', 'Functions'],
      dependents: ['LLM Fine-tuning'],
      recommendedOrder: 7
    },
    {
      id: 'n8',
      label: 'LLM Fine-tuning & RAG',
      category: 'Advanced AI',
      status: 'locked',
      mastery: 0,
      prerequisites: ['Transformer Self-Attention'],
      dependents: [],
      recommendedOrder: 8
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in pb-12">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-lg border border-white/20">
            <GitFork className="w-7 h-7" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-emerald-200 text-[10px] font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3 h-3 text-amber-300" />
              Prerequisite & Dependency Network
            </div>
            <h1 className="font-extrabold text-2xl text-white">AI Visual Knowledge Graph</h1>
            <p className="text-xs text-emerald-200">
              Interactive node graph displaying prerequisite dependencies, concept mastery & learning paths
            </p>
          </div>
        </div>
      </div>

      {/* Status Legend */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-500" />
          <span className="text-slate-700">Green = Mastered (&gt;80%)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-amber-500" />
          <span className="text-slate-700">Yellow = Needs Revision (50-79%)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500" />
          <span className="text-slate-700">Red = Weak Concept (&lt;50%)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-slate-400" />
          <span className="text-slate-700">Grey = Locked / Not Attempted</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Node Graph Grid */}
        <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 min-h-[420px] relative overflow-hidden flex flex-col justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
            {graphNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              let statusColor = 'border-slate-700 bg-slate-900/80 text-slate-400';
              let badgeColor = 'bg-slate-800 text-slate-400';

              if (node.status === 'mastered') {
                statusColor = 'border-emerald-500/60 bg-emerald-950/40 text-emerald-300 shadow-emerald-900/30';
                badgeColor = 'bg-emerald-500 text-white';
              } else if (node.mastery < 50 && node.status !== 'locked') {
                statusColor = 'border-rose-500/60 bg-rose-950/40 text-rose-300 shadow-rose-900/30 animate-pulse';
                badgeColor = 'bg-rose-500 text-white';
              } else if (node.status === 'needs-improvement') {
                statusColor = 'border-amber-500/60 bg-amber-950/40 text-amber-300 shadow-amber-900/30';
                badgeColor = 'bg-amber-500 text-white';
              }

              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`p-4 rounded-2xl border-2 text-left transition-all relative overflow-hidden group shadow-lg ${statusColor} ${
                    isSelected ? 'ring-4 ring-indigo-500 scale-102' : 'hover:scale-102'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Step {node.recommendedOrder} • {node.category}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeColor}`}>
                      {node.status === 'locked' ? 'Locked' : `${node.mastery}% Mastery`}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-sm text-white mb-1 group-hover:text-indigo-300 transition-colors">
                    {node.label}
                  </h3>

                  {node.prerequisites.length > 0 && (
                    <div className="text-[10px] text-slate-400 mt-2 flex items-center gap-1">
                      <span>Prereq:</span>
                      <span className="text-slate-300 font-medium truncate">{node.prerequisites.join(', ')}</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Node Details Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4">
          {selectedNode ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                  Concept Detail
                </span>
                <span className="text-xs font-extrabold text-slate-900">{selectedNode.mastery}% Mastery</span>
              </div>

              <div>
                <h3 className="font-extrabold text-lg text-slate-900 mb-1">{selectedNode.label}</h3>
                <p className="text-xs text-slate-500">Category: {selectedNode.category}</p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 block">Prerequisites Required:</span>
                {selectedNode.prerequisites.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedNode.prerequisites.map((p, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs rounded-lg font-medium">
                        ✓ {p}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">No prerequisites required (Fundamental node).</p>
                )}
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 block">Unlocks Dependent Concepts:</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedNode.dependents.map((d, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs rounded-lg font-medium">
                      ➜ {d}
                    </span>
                  ))}
                </div>
              </div>

              {selectedNode.mastery < 60 && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-xs text-amber-950">
                  ⚠️ <strong>Remediation Recommended:</strong> Mastery is below benchmark. Complete targeted re-teaching before advancing.
                </div>
              )}

              <button
                onClick={() => startRemedialLearning('t5')}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center gap-2"
              >
                <span>Launch Remedial Reteaching</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <Info className="w-10 h-10 text-indigo-400 mx-auto" />
              <h4 className="font-bold text-sm text-slate-800">Select a Concept Node</h4>
              <p className="text-xs text-slate-500">
                Click any node in the visual graph to view prerequisite dependencies and recommended learning order.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
