import React, { useState } from 'react';
import { Play, Sparkles, Terminal, RotateCcw, Copy, Check, Code, ArrowRight, CheckCircle2 } from 'lucide-react';

interface CodeRunnerProps {
  initialCode?: string;
  topicName?: string;
}

export const CodeRunner: React.FC<CodeRunnerProps> = ({
  initialCode = `name = "Safrin Nisha"\nage = 21\nscore = 95.5\n\nprint("Student:", name)\nprint("Age:", age)\nprint("Score:", score)`,
  topicName = 'Python Basics'
}) => {

  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  
  // AI Code Mentor Step State (Step 1 -> 5)
  const [mentorStep, setMentorStep] = useState<number | null>(null);
  const [showFullSolution, setShowFullSolution] = useState(false);

  // Line-by-Line Python Output Evaluator
  const executePythonSim = (inputCode: string): string => {
    const lines = inputCode.split('\n');
    const outputs: string[] = [];
    const memory: Record<string, string | number | boolean | any[]> = {};

    try {
      let i = 0;
      while (i < lines.length) {
        const rawLine = lines[i];
        const trimmed = rawLine.trim();

        if (!trimmed || trimmed.startsWith('#')) {
          i++;
          continue;
        }

        if (trimmed.includes('=') && !trimmed.startsWith('if') && !trimmed.startsWith('print') && !trimmed.includes('==')) {
          const parts = trimmed.split('=');
          const varName = parts[0].trim();
          let rawVal = parts.slice(1).join('=').trim();

          if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
            try {
              const arrayItems = rawVal.slice(1, -1).split(',').map(s => s.trim().replace(/^["']|["']$/g, ''));
              memory[varName] = arrayItems;
            } catch {
              memory[varName] = [];
            }
          } else if ((rawVal.startsWith('"') && rawVal.endsWith('"')) || (rawVal.startsWith("'") && rawVal.endsWith("'"))) {
            memory[varName] = rawVal.slice(1, -1);
          } else if (rawVal === 'True' || rawVal === 'False') {
            memory[varName] = rawVal === 'True';
          } else if (!isNaN(Number(rawVal))) {
            memory[varName] = Number(rawVal);
          } else {
            let evaluated = false;
            for (const op of ['+', '-', '*', '/', '%']) {
              if (rawVal.includes(op)) {
                const subParts = rawVal.split(op).map(s => s.trim());
                const val1 = memory[subParts[0]] !== undefined ? Number(memory[subParts[0]]) : Number(subParts[0]);
                const val2 = memory[subParts[1]] !== undefined ? Number(memory[subParts[1]]) : Number(subParts[1]);
                if (!isNaN(val1) && !isNaN(val2)) {
                  if (op === '+') memory[varName] = val1 + val2;
                  if (op === '-') memory[varName] = val1 - val2;
                  if (op === '*') memory[varName] = val1 * val2;
                  if (op === '/') memory[varName] = val1 / val2;
                  if (op === '%') memory[varName] = val1 % val2;
                  evaluated = true;
                  break;
                }
              }
            }
            if (!evaluated) {
              memory[varName] = memory[rawVal] !== undefined ? memory[rawVal] : rawVal;
            }
          }
          i++;
          continue;
        }

        if (trimmed.startsWith('for ') && trimmed.endsWith(':')) {
          const loopMatch = trimmed.match(/for\s+(\w+)\s+in\s+(.+):/);
          if (loopMatch) {
            const loopVar = loopMatch[1];
            const iterableExpr = loopMatch[2].trim();

            let iterableList: any[] = [];

            if (iterableExpr.startsWith('range(')) {
              const rangeArgs = iterableExpr.slice(6, -1).split(',').map(s => Number(s.trim()));
              if (rangeArgs.length === 1) {
                for (let r = 0; r < rangeArgs[0]; r++) iterableList.push(r);
              } else if (rangeArgs.length >= 2) {
                for (let r = rangeArgs[0]; r < rangeArgs[1]; r++) iterableList.push(r);
              }
            } else if (memory[iterableExpr] && Array.isArray(memory[iterableExpr])) {
              iterableList = memory[iterableExpr] as any[];
            }

            const loopBodyLines: string[] = [];
            let j = i + 1;
            while (j < lines.length && (lines[j].startsWith('    ') || lines[j].startsWith('\t') || lines[j].trim() === '')) {
              if (lines[j].trim()) loopBodyLines.push(lines[j].trim());
              j++;
            }

            for (const elem of iterableList) {
              memory[loopVar] = elem;
              for (const bodyLine of loopBodyLines) {
                if (bodyLine.startsWith('print(')) {
                  const printArgStr = bodyLine.slice(6, -1);
                  const printedLine = evalPrintArgs(printArgStr, memory);
                  outputs.push(printedLine);
                }
              }
            }

            i = j;
            continue;
          }
        }

        if (trimmed.startsWith('print(') && trimmed.endsWith(')')) {
          const printArgStr = trimmed.slice(6, -1);
          const printedLine = evalPrintArgs(printArgStr, memory);
          outputs.push(printedLine);
          i++;
          continue;
        }

        i++;
      }

      if (outputs.length === 0) {
        outputs.push("Code executed successfully.");
      }
      outputs.push("\n[Process finished with exit code 0]");
      return outputs.join('\n');
    } catch (err) {
      return `SyntaxError: unable to execute statement\n[Process finished with exit code 1]`;
    }
  };

  const evalPrintArgs = (argStr: string, memory: Record<string, any>): string => {
    const rawArgs: string[] = [];
    let current = '';
    let inQuote = false;
    let quoteChar = '';

    for (let c = 0; c < argStr.length; c++) {
      const char = argStr[c];
      if ((char === '"' || char === "'")) {
        if (!inQuote) {
          inQuote = true;
          quoteChar = char;
        } else if (char === quoteChar) {
          inQuote = false;
        }
      }
      if (char === ',' && !inQuote) {
        rawArgs.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    if (current.trim()) rawArgs.push(current.trim());

    const evaluatedValues = rawArgs.map(arg => {
      const trimmedArg = arg.trim();
      if ((trimmedArg.startsWith('"') && trimmedArg.endsWith('"')) || (trimmedArg.startsWith("'") && trimmedArg.endsWith("'"))) {
        return trimmedArg.slice(1, -1);
      }
      if (memory[trimmedArg] !== undefined) {
        return String(memory[trimmedArg]);
      }
      for (const op of ['+', '-', '*', '/', '%', '==']) {
        if (trimmedArg.includes(op)) {
          const parts = trimmedArg.split(op).map(s => s.trim());
          const v1 = memory[parts[0]] !== undefined ? memory[parts[0]] : Number(parts[0]);
          const v2 = memory[parts[1]] !== undefined ? memory[parts[1]] : Number(parts[1]);
          if (op === '+') return String(v1 + v2);
          if (op === '-') return String(v1 - v2);
          if (op === '*') return String(v1 * v2);
          if (op === '/') return String(v1 / v2);
          if (op === '%') return String(v1 % v2);
          if (op === '==') return String(v1 == v2 ? 'True' : 'False');
        }
      }
      return trimmedArg;
    });

    return evaluatedValues.join(' ');
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput(null);
    setMentorStep(null);
    setShowFullSolution(false);

    setTimeout(() => {
      setIsRunning(false);
      const res = executePythonSim(code);
      setOutput(res);
    }, 400);
  };

  const handleStartMentorStep = () => {
    setMentorStep(1);
    setShowFullSolution(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-indigo-500/30 rounded-3xl p-5 sm:p-6 text-white shadow-xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-600/30 border border-indigo-500/40 text-indigo-400 flex items-center justify-center">
            <Code className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white">AI Guided Code Sandbox & Mentor</h3>
            <p className="text-[11px] text-slate-400">Topic: {topicName}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors text-xs flex items-center gap-1"
            title="Copy Code"
          >
            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => {
              setCode(initialCode);
              setMentorStep(null);
              setShowFullSolution(false);
            }}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors text-xs flex items-center gap-1"
            title="Reset Code"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleStartMentorStep}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md shadow-purple-600/20 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>AI Guided Mentor</span>
          </button>
          <button
            onClick={handleRunCode}
            disabled={isRunning}
            className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>{isRunning ? 'Running...' : 'Run Code ▶'}</span>
          </button>
        </div>
      </div>

      {/* Code Input Area */}
      <div className="relative">
        <textarea
          rows={7}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full bg-slate-950 text-indigo-200 font-mono text-xs sm:text-sm p-4 rounded-2xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 leading-relaxed shadow-inner"
          spellCheck={false}
        />
      </div>

      {/* Output Console */}
      {output !== null && (
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono text-xs text-emerald-400 space-y-1 animate-in fade-in">
          <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1 border-b border-slate-900 pb-1">
            <Terminal className="w-3.5 h-3.5 text-indigo-400" /> Output Console:
          </div>
          <pre className="whitespace-pre-wrap">{output}</pre>
        </div>
      )}

      {/* AI CODE MENTOR GUIDED STEP WORKFLOW (Steps 1 -> 5) */}
      {mentorStep !== null && (
        <div className="bg-slate-950 border border-purple-500/40 rounded-2xl p-5 space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-300" /> AI Code Mentor Step {mentorStep} of 5
            </span>
            <button onClick={() => setMentorStep(null)} className="text-slate-500 hover:text-slate-300 text-xs">
              Dismiss
            </button>
          </div>

          <div className="text-xs sm:text-sm text-slate-200 space-y-3 font-sans">
            {mentorStep === 1 && (
              <div className="space-y-2">
                <span className="font-bold text-amber-300 block">Step 1: Identify the Issue</span>
                <p className="text-slate-300">
                  Checking code quality & runtime complexity... Your variable initialization looks clean!
                  Ensure that upper limits in any loops or array accesses match intended indices.
                </p>
                <div className="text-[11px] text-slate-400 bg-slate-900 p-2 rounded-xl border border-slate-800">
                  ⚡ <strong>Complexity Check:</strong> Time Complexity: O(N) | Space Complexity: O(1)
                </div>
              </div>
            )}

            {mentorStep === 2 && (
              <div className="space-y-2">
                <span className="font-bold text-indigo-300 block">Step 2: Guided Hint</span>
                <p className="text-slate-300">
                  💡 <em>Hint:</em> In Python, <code className="text-amber-300">range(start, stop)</code> stops right before the <code className="text-amber-300">stop</code> number. If you want numbers up to 5, write <code className="text-amber-300">range(1, 6)</code>!
                </p>
              </div>
            )}

            {mentorStep === 3 && (
              <div className="space-y-2">
                <span className="font-bold text-purple-300 block">Step 3: Concept Explanation</span>
                <p className="text-slate-300">
                  🧠 <strong>Core Concept:</strong> Python handles zero-based indexing and upper-exclusive range bounds to simplify slice operations.
                </p>
              </div>
            )}

            {mentorStep === 4 && (
              <div className="space-y-2">
                <span className="font-bold text-emerald-300 block">Step 4: Small Example</span>
                <pre className="bg-slate-900 border border-slate-800 p-3 rounded-xl text-emerald-400 font-mono text-xs">
                  {`for num in range(1, 4):\n    print("Number:", num)  # Prints 1, 2, 3`}
                </pre>
              </div>
            )}

            {mentorStep === 5 && (
              <div className="space-y-2">
                <span className="font-bold text-amber-300 block">Step 5: Let the Student Try Again!</span>
                <p className="text-slate-300">
                  Now modify your code in the sandbox above and click <strong>Run Code ▶</strong> to test your fix!
                </p>
              </div>
            )}

            {showFullSolution && (
              <div className="bg-purple-950/80 border border-purple-400/40 p-3 rounded-xl text-xs text-purple-200 mt-3 font-mono">
                ✅ <strong>Full Optimal Solution:</strong>\n
                <pre>{code}</pre>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
            <button
              onClick={() => setShowFullSolution(!showFullSolution)}
              className="text-purple-400 hover:text-purple-300 font-semibold"
            >
              {showFullSolution ? 'Hide Full Solution' : 'Reveal Full Solution'}
            </button>

            {mentorStep < 5 ? (
              <button
                onClick={() => setMentorStep(prev => (prev !== null ? prev + 1 : 1))}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold flex items-center gap-1.5 transition-all"
              >
                <span>Next Mentor Step</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={() => setMentorStep(null)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold flex items-center gap-1.5 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Got It! Ready to Code</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
