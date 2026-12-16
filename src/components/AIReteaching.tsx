import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speech';
import { CodeRunner } from './CodeRunner';
import {
  Volume2,
  VolumeX,
  ArrowRight,
  Lightbulb,
  BookOpen
} from 'lucide-react';
import type { Language } from '../types';

export const AIReteaching: React.FC = () => {
  const { selectedTopic, setActiveTab, activeLanguage, setActiveLanguage } = useApp();
  const [isPlayingTTS, setIsPlayingTTS] = useState(false);

  const topicName = selectedTopic ? selectedTopic.title : 'Python Loops';
  const topicId = selectedTopic ? selectedTopic.id : 't5';

  const getTopicLessonData = () => {
    switch (topicId) {
      case 't1': // Variables
        return {
          tanglishExp: `Variable na values-ah store panna use aagura oru Memory Box or Container! Memory-la oru name assign panni data-va store panrom.\nExample: \`age = 20\`, \`name = 'Safrin'\`.`,
          taExp: `மாறி (Variable) என்பது தரவுகளைச் சேமிக்க பயன்படும் ஒரு நினைவகக் கொள்கலன் ஆகும். பெயர் மூலம் தகவல்களை எளிதாக அணுகலாம்.`,
          enExp: `A variable is a named memory container used to store data values like numbers, text, or booleans for processing.`,
          analogyTitle: `Storage Box Analogy:`,
          analogyDesc: `Think of a variable as a labeled cardboard box in your room. If you write "shoes" on the box, you can put shoes inside and retrieve them anytime by name!`,
          sampleCode: `name = "Safrin Nisha"\nage = 21\nscore = 95.5\n\nprint("Student:", name)\nprint("Age:", age)\nprint("Score:", score)`
        };
      case 't2': // Data Types
        return {
          tanglishExp: `Data Types na namma store panra data enna type (Number, Text, True/False) nu Python-ku solradhu.\nMain types: \`int\` (Numbers), \`float\` (Decimals), \`str\` (Text), \`bool\` (True/False).`,
          taExp: `தரவு வகைகள் (Data Types) என்பவை நிரலில் நாம் பயன்படுத்தும் தரவின் தன்மையைக் (எண், உரை, உண்மை/பொய்) குறிப்பதாகும்.`,
          enExp: `Data types define the classification of data items such as integers, floating point numbers, strings, and boolean values.`,
          analogyTitle: `Different Currency Types:`,
          analogyDesc: `Just like currency can be coins (int), paper notes (float), or digital vouchers (str), Python organizes values into distinct data types.`,
          sampleCode: `item_count = 5          # Integer\nprice = 99.99          # Float\nproduct_name = "Laptop" # String\nis_available = True     # Boolean\n\nprint(type(product_name))`
        };
      case 't3': // Operators
        return {
          tanglishExp: `Operators na values & variables mela mathematical or logical calculations panna use aagura symbols!\nExamples: Arithmetic (\`+\`, \`-\`, \`*\`, \`/\`), Comparison (\`==\`, \`>\`), Logical (\`and\`, \`or\`).`,
          taExp: `இயக்கிகள் (Operators) என்பவை எண்கள் மற்றும் மாறிகளின் மீது கணித அல்லது தர்க்கரீதியான கணக்கீடுகளைச் செய்ய பயன்படும் குறியீடுகள் ஆகும்.`,
          enExp: `Operators are special symbols that perform arithmetic, comparison, and logical computations on variables and operands.`,
          analogyTitle: `Calculator Buttons:`,
          analogyDesc: `Operators are like the +, -, = buttons on a calculator that take inputs and compute outputs instantly.`,
          sampleCode: `a = 15\nb = 4\n\nprint("Addition:", a + b)\nprint("Remainder:", a % b)\nprint("Is Equal:", a == b)`
        };
      case 't4': // Conditional Statements
        return {
          tanglishExp: `Conditional Statements na oru condition \`True\` ah irundha oru action-um, \`False\` ah irundha vera action-um panna \`if\`, \`elif\`, \`else\` logic!`,
          taExp: `நிபந்தனை கூற்றுகள் (Conditional Statements) என்பவை குறிப்பிட்ட நிபந்தனை உண்மையா அல்லது தவறா என்பதைப் பொறுத்து நிரலை இயக்கும்.`,
          enExp: `Conditional statements allow your program to make decisions and execute different blocks of code based on boolean evaluation.`,
          analogyTitle: `Traffic Signal Decision:`,
          analogyDesc: `If signal is Red -> Stop vehicle. Else if signal is Yellow -> Wait. Else -> Drive! That is exact if-elif-else logic.`,
          sampleCode: `marks = 85\n\nif marks >= 90:\n    print("Grade: A+")\nelif marks >= 75:\n    print("Grade: A")\nelse:\n    print("Grade: B")`
        };
      case 't6': // Functions
        return {
          tanglishExp: `Function na reusable code block! \`def\` keyword use panni declare panrom. Same calculation-ah 10 places-la call panna useful-ah irukkum.`,
          taExp: `சார்புகள் (Functions) என்பவை மீண்டும் பயன்படுத்தக்கூடிய நிரல் தொகுதிகள் ஆகும். \`def\` என்ற குறியீட்டைப் பயன்படுத்தி உருவாக்கலாம்.`,
          enExp: `A function is a block of organized, reusable code used to perform a single, related action declared using \`def\`.`,
          analogyTitle: `Coffee Vending Machine:`,
          analogyDesc: `You press one button (function call) with inputs (milk/sugar), and it executes internal steps and returns hot coffee!`,
          sampleCode: `def calculate_total(price, quantity):\n    return price * quantity\n\nbill = calculate_total(50, 3)\nprint("Total Bill Amount:", bill)`
        };
      case 't7': // Lists
        return {
          tanglishExp: `List \`[]\` na multiple items-ah single variable-la ordered & editable manner-la store panna data structure!\nIndexing 0-le irundhu start aagum.`,
          taExp: `பட்டியல் (List \`[]\`) என்பது பல மதிப்புகளை ஒரே மாறியில் வரிசையாகச் சேமிக்கும் ஒரு தரவு அமைப்பாகும்.`,
          enExp: `A list is an ordered, mutable sequence of elements enclosed in square brackets \`[]\` supporting dynamic indexing and slicing.`,
          analogyTitle: `Grocery Shopping List:`,
          analogyDesc: `A paper list where you can write items 1, 2, 3... and add new items or scratch off items anytime!`,
          sampleCode: `fruits = ["Apple", "Banana", "Mango"]\nfruits.append("Orange")\n\nprint("First Fruit:", fruits[0])\nprint("All Fruits:", fruits)`
        };
      default: // Loops (t5)
        return {
          tanglishExp: `Loop na oru particular task-ah repeated-ah execute panna use panra logic. 100 times print panna 100 lines write panna thevaiyilla, simple 2-line loop podhum!`,
          taExp: `லூப் (Loop) என்பது ஒரு குறிப்பிட்ட பணியை மீண்டும் மீண்டும் இயக்குவதற்குப் பயன்படும் நிரல் அமைப்பாகும்.`,
          enExp: `A loop is a programming structure that repeats a sequence of instructions until a specific condition is met.`,
          analogyTitle: `Shopping Cart Billing System:`,
          analogyDesc: `Imagine an e-commerce app calculating total bill amount. It takes item 1, adds price, takes item 2, adds price... until all items in your cart are processed!`,
          sampleCode: `items = ["Laptop", "Mouse", "Keyboard"]\n\nfor item in items:\n    print("Processing item:", item)\n\nprint("All items processed!")`
        };
    }
  };

  const lesson = getTopicLessonData();

  const handleSpeakLesson = () => {
    if (isPlayingTTS) {
      speechService.stopSpeaking();
      setIsPlayingTTS(false);
      return;
    }

    let textToSpeak = '';
    if (activeLanguage === 'tanglish') {
      textToSpeak = `${topicName} lesson-ku welcome. ${lesson.tanglishExp}`;
    } else if (activeLanguage === 'ta') {
      textToSpeak = `${topicName} பாடத்திற்கு நல்வரவு. ${lesson.taExp}`;
    } else {
      textToSpeak = `Welcome to ${topicName} lesson. ${lesson.enExp}`;
    }

    setIsPlayingTTS(true);
    speechService.speak(
      textToSpeak,
      activeLanguage,
      () => setIsPlayingTTS(true),
      () => setIsPlayingTTS(false)
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in pb-12">
      <div className="bg-gradient-to-r from-amber-600 via-indigo-900 to-purple-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-200 text-xs font-bold mb-2">
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {activeLanguage === 'ta'
                  ? 'AI பாடம் கற்றல்'
                  : 'Interactive AI Concept Lesson'}
              </span>
            </div>
            <h1 className="font-extrabold text-2xl sm:text-3xl text-white">
              {activeLanguage === 'ta'
                ? `${topicName} பாடத்தைக் கற்றுக் கொள்வோம்`
                : `Let's Master ${topicName}`}
            </h1>
            <p className="text-xs sm:text-sm text-indigo-200 mt-1">
              {activeLanguage === 'ta'
                ? 'எளிய விளக்கம், நடைமுறை எடுத்துக்காட்டுகள் மற்றும் நேரலை நிரல் சோதனைகள்.'
                : 'Broken down into simple language with everyday examples & live code runner.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-black/30 p-1 rounded-xl border border-white/20">
              {(['tanglish', 'ta', 'en'] as Language[]).map(lang => (
                <button
                  key={lang}
                  onClick={() => setActiveLanguage(lang)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                    activeLanguage === lang
                      ? 'bg-white text-indigo-950 shadow-md font-bold'
                      : 'text-indigo-200 hover:text-white'
                  }`}
                >
                  {lang === 'tanglish' ? 'Tanglish' : lang === 'ta' ? 'தமிழ்' : 'EN'}
                </button>
              ))}
            </div>

            <button
              onClick={handleSpeakLesson}
              className={`p-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                isPlayingTTS
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'bg-white text-indigo-950 hover:bg-indigo-50 shadow-md'
              }`}
            >
              {isPlayingTTS ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-indigo-600" />}
              <span className="hidden sm:inline">
                {isPlayingTTS
                  ? 'Stop Audio'
                  : activeLanguage === 'ta'
                  ? 'பாடத்தை கேட்க'
                  : 'Speak Lesson'}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            1
          </div>
          <h2 className="font-bold text-lg text-slate-900">
            {activeLanguage === 'ta' ? 'எளிய விளக்கம்' : activeLanguage === 'tanglish' ? 'Simple Tanglish Breakdown' : 'Simple Concept Explanation'}
          </h2>
        </div>

        <div className="bg-indigo-50/60 border border-indigo-100 rounded-2xl p-4 text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
          {activeLanguage === 'ta'
            ? lesson.taExp
            : activeLanguage === 'tanglish'
            ? lesson.tanglishExp
            : lesson.enExp}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            2
          </div>
          <h2 className="font-bold text-lg text-slate-900">
            {activeLanguage === 'ta' ? 'நடைமுறை வாழ்க்கை எடுத்துக்காட்டு' : 'Real World Example Analogy'}
          </h2>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-100 rounded-2xl p-5 flex items-start gap-4">
          <Lightbulb className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-slate-800 leading-relaxed space-y-1">
            <strong className="font-bold text-purple-900">{lesson.analogyTitle}</strong>
            <p>{lesson.analogyDesc}</p>
          </div>
        </div>
      </div>

      <div>
        <CodeRunner topicName={topicName} initialCode={lesson.sampleCode} />
      </div>

      <div className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">
            {activeLanguage === 'ta' ? 'அடுத்த கட்டம்' : 'Next Step'}
          </span>
          <h3 className="font-extrabold text-xl text-white mt-1">
            {activeLanguage === 'ta' ? 'பயிற்சி வினாக்களுக்குத் தயாரா?' : 'Ready for Practice & Quiz?'}
          </h3>
          <p className="text-xs text-indigo-200 mt-1">
            {activeLanguage === 'ta'
              ? 'இந்த பாடத்தின் புரிதலைச் சோதிக்க பயிற்சி வினாக்களைத் தொடங்கவும்.'
              : `Test your understanding of ${topicName} with targeted practice questions.`}
          </p>
        </div>

        <button
          onClick={() => setActiveTab('practice')}
          className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-lg shadow-amber-400/20 transition-all flex items-center gap-2 flex-shrink-0"
        >
          <span>{activeLanguage === 'ta' ? 'பயிற்சியைத் தொடங்குக' : 'Start Practice Questions'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
