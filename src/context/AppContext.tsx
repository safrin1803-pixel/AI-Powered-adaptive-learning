import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import type {
  StudentProfile,
  Subject,
  Topic,
  LearningGap,
  LearningPathNode,
  Language,
  ToastNotification,
  ConceptStatus,
  UserRole
} from '../types';
import { geminiService } from '../services/gemini';

export type ActiveTab =
  | 'dashboard'
  | 'learn'
  | 'quiz'
  | 'gaps'
  | 'tutor'
  | 'path'
  | 'progress'
  | 'profile'
  | 'reteaching'
  | 'practice'
  | 'retest'
  | 'viva'
  | 'faculty'
  | 'notes'
  | 'pdf'
  | 'graph'
  | 'revision'
  | 'projects';

interface AppContextType {
  isLoggedIn: boolean;
  login: (name: string, email: string, course: string, role?: UserRole) => void;
  loginAsDemo: () => void;
  loginAsFacultyDemo: () => void;
  logout: () => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  profile: StudentProfile;
  setProfile: React.Dispatch<React.SetStateAction<StudentProfile>>;
  subjects: Subject[];
  learningGaps: LearningGap[];
  learningPath: LearningPathNode[];
  selectedSubject: Subject;
  setSelectedSubject: (subject: Subject) => void;
  selectedTopic: Topic | null;
  setSelectedTopic: (topic: Topic | null) => void;
  activeLanguage: Language;
  setActiveLanguage: (lang: Language) => void;
  toasts: ToastNotification[];
  addToast: (title: string, message: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  geminiApiKey: string;
  setGeminiApiKey: (key: string) => void;
  isVoiceModalOpen: boolean;
  setIsVoiceModalOpen: (open: boolean) => void;
  isPodcastModalOpen: boolean;
  setIsPodcastModalOpen: (open: boolean) => void;

  // New Adaptive Extensions
  savedNotes: any[];
  setSavedNotes: React.Dispatch<React.SetStateAction<any[]>>;
  
  // Adaptive Learning & Workflow Helpers
  startRemedialLearning: (topicId: string) => void;
  completePractice: () => void;
  completeRetest: (score: number) => void;
  resetDemoData: () => void;
  resetLearningData: () => void;
  triggerConfetti: () => void;
}

const initialProfile: StudentProfile = {
  name: 'Safrin Nisha',
  email: 'safrin.nisha@college.edu',
  course: 'B.Tech – Artificial Intelligence and Data Science',
  level: 'Intermediate',
  preferredLanguage: 'tanglish',
  streakDays: 7,
  overallProgress: 72,
  quizAccuracy: 78,
  conceptsMastered: 18,
  learningGapsCount: 2
};

const initialFacultyProfile: StudentProfile = {
  name: 'Dr. APJ Rajesh Kumar',
  email: 'prof.rajesh@college.edu',
  course: 'Senior Professor & HOD, AI & DS Dept',
  level: 'Advanced',
  preferredLanguage: 'tanglish',
  streakDays: 45,
  overallProgress: 95,
  quizAccuracy: 98,
  conceptsMastered: 50,
  learningGapsCount: 0
};

const initialSubjects: Subject[] = [
  {
    id: 'ml',
    name: 'Machine Learning',
    description: 'Supervised learning, classification models, regression, decision trees, and model evaluation.',
    iconName: 'Cpu',
    progress: 68,
    completedTopics: 4,
    totalTopics: 6,
    currentTopic: 'Classification',
    recommendedTopic: 'Confusion Matrix & ROC',
    units: [
      {
        id: 'u-ml-1',
        subjectId: 'ml',
        title: 'Unit 1: Supervised Learning',
        description: 'Predictive algorithms, classification, regression, and cost optimization.',
        topics: [
          {
            id: 't-ml-1',
            subjectId: 'ml',
            unitId: 'u-ml-1',
            title: 'Classification',
            description: 'Categorizing data into discrete labels using logistic regression, decision trees, and SVM.',
            status: 'needs-improvement',
            progress: 52,
            difficulty: 'Intermediate',
            score: 52,
            isWeak: true,
            details: {
              simpleExplanation: 'Classification is assigning data items to pre-defined categories (e.g. Email -> Spam or Not Spam).',
              detailedExplanation: 'In supervised learning, classification maps input feature vectors to discrete target class labels. Linear classifiers find a hyper-plane separating classes, while tree-based models split feature spaces recursively.',
              keyPoints: [
                'Predicts categorical output labels',
                'Evaluated using Accuracy, Precision, Recall, F1-Score',
                'Common algorithms: Logistic Regression, Decision Trees, SVM, Random Forest'
              ],
              examples: [
                'Medical Diagnosis: Predict if tumor is Benign or Malignant',
                'Email Filtering: Spam vs Inbox classification'
              ],
              analogy: 'Like a post office sorting letters into different city boxes based on zip codes!',
              advantages: ['High accuracy on structured data', 'Clear probabilistic boundary outputs'],
              disadvantages: ['Sensitive to class imbalance', 'Requires labeled training datasets'],
              applications: ['Fraud Detection', 'Image Recognition', 'Customer Churn Prediction'],
              commonMistakes: [
                'Confusing Precision with Recall',
                'Not scaling features before running distance-based classifiers (KNN/SVM)'
              ],
              interviewQuestions: [
                'What is the difference between Generative and Discriminative classifiers?',
                'How do you handle severe class imbalance in classification?'
              ],
              examPoints: [
                'Derive Logistic Loss function formulation.',
                'Draw and explain Confusion Matrix metrics (TP, FP, TN, FN).'
              ],
              quickRevision: 'Classification = Predicting discrete class labels from input features using decision boundaries.'
            }
          },
          {
            id: 't-ml-2',
            subjectId: 'ml',
            unitId: 'u-ml-1',
            title: 'Linear Regression',
            description: 'Modeling continuous numeric outputs using line-of-best-fit and gradient descent.',
            status: 'completed',
            progress: 92,
            difficulty: 'Beginner',
            score: 92,
            details: {
              simpleExplanation: 'Linear Regression predicts a continuous number (e.g., house prices based on square footage).',
              detailedExplanation: 'Fits a linear equation y = wx + b minimizing Mean Squared Error (MSE) loss using Ordinary Least Squares or Gradient Descent optimization.',
              keyPoints: ['Predicts continuous values', 'Minimizes Mean Squared Error', 'Assumes linear feature relationship'],
              examples: ['Predicting house prices based on size', 'Estimating salary based on experience years'],
              analogy: 'Drawing a trendline on a scatter plot to guess where the next point will land!',
              advantages: ['Interpretable coefficients', 'Fast training and inference'],
              disadvantages: ['Prone to underfitting non-linear data', 'Sensitive to extreme outliers'],
              applications: ['Financial Forecasting', 'Stock Trend Analysis', 'Sales Prediction'],
              commonMistakes: ['Ignoring multicollinearity among features', 'Not checking residual normality'],
              interviewQuestions: ['How does L1 (Lasso) differ from L2 (Ridge) regularization?'],
              examPoints: ['Write the closed-form Normal Equation formula: w = (X^T X)^-1 X^T y.'],
              quickRevision: 'Linear Regression fits y = wx + b minimizing MSE for continuous predictions.'
            }
          }
        ]
      }
    ],
    topics: [
      {
        id: 't-ml-1',
        subjectId: 'ml',
        title: 'Classification',
        description: 'Categorizing data into discrete labels using logistic regression, decision trees, and SVM.',
        status: 'needs-improvement',
        progress: 52,
        difficulty: 'Intermediate',
        score: 52,
        isWeak: true
      },
      {
        id: 't-ml-2',
        subjectId: 'ml',
        title: 'Linear Regression',
        description: 'Modeling continuous numeric outputs using line-of-best-fit.',
        status: 'completed',
        progress: 92,
        difficulty: 'Beginner',
        score: 92
      }
    ]
  },
  {
    id: 'genai',
    name: 'Generative AI',
    description: 'LLMs, Transformer Self-Attention, Diffusion Models, Prompting, and RAG.',
    iconName: 'Sparkles',
    progress: 75,
    completedTopics: 3,
    totalTopics: 5,
    currentTopic: 'Transformer Self-Attention',
    recommendedTopic: 'Diffusion Models',
    units: [
      {
        id: 'u-genai-1',
        subjectId: 'genai',
        title: 'Unit 1: Attention & Architectures',
        description: 'Backbone architectures powering modern Large Language Models.',
        topics: [
          {
            id: 't-genai-1',
            subjectId: 'genai',
            unitId: 'u-genai-1',
            title: 'Transformer Self-Attention',
            description: 'Scaled Dot-Product Attention mechanism allowing parallel token relationship modeling.',
            status: 'needs-improvement',
            progress: 51,
            difficulty: 'Advanced',
            score: 51,
            isWeak: true,
            details: {
              simpleExplanation: 'Self-Attention allows an AI model to look at all words in a sentence simultaneously and figure out which words relate most to each other.',
              detailedExplanation: 'Computes Attention(Q, K, V) = softmax(Q K^T / sqrt(d_k)) V. Queries, Keys, and Values are projected vectors used to measure semantic affinity across sequence positions.',
              keyPoints: [
                'Parallel processing instead of sequential RNN recurrence',
                'Computes Q, K, V matrix projections',
                'Scaled by sqrt(d_k) to prevent exploding gradients'
              ],
              examples: ['Understanding "it" in "The animal didn\'t cross the street because it was too tired"'],
              analogy: 'Like a teacher highlighting matching keywords across an entire page with different colored markers at once!',
              advantages: ['Unlocks parallel GPU training', 'Captures long-range dependencies effortlessly'],
              disadvantages: ['Quadratic O(N^2) time & memory complexity with sequence length N'],
              applications: ['ChatGPT / Gemini LLMs', 'Machine Translation', 'Code Generation'],
              commonMistakes: ['Confusing Query vector with Key vector roles'],
              interviewQuestions: ['Why do we divide Q K^T by sqrt(d_k) before applying Softmax?'],
              examPoints: ['Draw full Transformer Encoder-Decoder block diagram with Multi-Head Attention.'],
              quickRevision: 'Self-Attention = Softmax(Q K^T / sqrt(d_k)) V. Enables parallel long-range token relationships!'
            }
          }
        ]
      }
    ],
    topics: [
      {
        id: 't-genai-1',
        subjectId: 'genai',
        title: 'Transformer Self-Attention',
        description: 'Scaled Dot-Product Attention mechanism allowing parallel token relationship modeling.',
        status: 'needs-improvement',
        progress: 51,
        difficulty: 'Advanced',
        score: 51,
        isWeak: true
      }
    ]
  },
  {
    id: 'python',
    name: 'Python Programming',
    description: 'Master core logic, syntax, data structures, and OOP in Python.',
    iconName: 'Code',
    progress: 68,
    completedTopics: 4,
    totalTopics: 8,
    currentTopic: 'Loops',
    recommendedTopic: 'Functions',
    topics: [
      { id: 't1', subjectId: 'python', title: 'Variables', description: 'Variable declaration, type assignment, and naming rules.', status: 'completed', progress: 100, difficulty: 'Beginner', score: 90 },
      { id: 't2', subjectId: 'python', title: 'Data Types', description: 'Integers, floats, strings, booleans, and type casting.', status: 'completed', progress: 100, difficulty: 'Beginner', score: 85 },
      { id: 't3', subjectId: 'python', title: 'Operators', description: 'Arithmetic, logical, comparison, and bitwise operations.', status: 'completed', progress: 100, difficulty: 'Beginner', score: 88 },
      { id: 't4', subjectId: 'python', title: 'Conditional Statements', description: 'If, elif, else branches and nested conditionals.', status: 'completed', progress: 100, difficulty: 'Beginner', score: 82 },
      { id: 't5', subjectId: 'python', title: 'Loops', description: 'For loops, while loops, range(), break and continue statements.', status: 'needs-improvement', progress: 45, difficulty: 'Intermediate', score: 45, isWeak: true },
      { id: 't6', subjectId: 'python', title: 'Functions', description: 'Def, arguments, return values, and lambda functions.', status: 'needs-improvement', progress: 52, difficulty: 'Intermediate', score: 52, isWeak: true },
      { id: 't7', subjectId: 'python', title: 'Lists', description: 'Indexing, slicing, list methods, and list comprehensions.', status: 'completed', progress: 100, difficulty: 'Intermediate', score: 78 },
      { id: 't8', subjectId: 'python', title: 'Dictionaries', description: 'Key-value pairs, nested dictionaries, and dictionary methods.', status: 'locked', progress: 0, difficulty: 'Advanced' }
    ]
  },
  {
    id: 'dsa',
    name: 'Data Structures',
    description: 'Arrays, Stacks, Queues, Linked Lists, Trees, Graphs, and Big-O efficiency.',
    iconName: 'Layers',
    progress: 55,
    completedTopics: 4,
    totalTopics: 6,
    currentTopic: 'Stack Operations',
    recommendedTopic: 'Binary Trees',
    topics: [
      { id: 't-dsa-1', subjectId: 'dsa', title: 'Stack Operations', description: 'LIFO principle, Push/Pop, Underflow, and Expression evaluation.', status: 'needs-improvement', progress: 42, difficulty: 'Intermediate', score: 42, isWeak: true },
      { id: 't-dsa-2', subjectId: 'dsa', title: 'Queue Operations', description: 'FIFO principle, Enqueue/Dequeue, Circular Queues, and Priority Queues.', status: 'completed', progress: 76, difficulty: 'Intermediate', score: 76 }
    ]
  },
  {
    id: 'dbms',
    name: 'DBMS & SQL',
    description: 'Relational model, SQL Joins, Normalization, ACID transactions, and indexing.',
    iconName: 'Database',
    progress: 58,
    completedTopics: 3,
    totalTopics: 5,
    currentTopic: 'SQL Joins',
    recommendedTopic: 'Normalization 3NF',
    topics: [
      { id: 't-dbms-1', subjectId: 'dbms', title: 'SQL Joins', description: 'INNER, LEFT, RIGHT, and FULL OUTER joins across relational tables.', status: 'needs-improvement', progress: 48, difficulty: 'Intermediate', score: 48, isWeak: true },
      { id: 't-dbms-2', subjectId: 'dbms', title: 'Normalization 3NF', description: '1NF, 2NF, 3NF, and BCNF relational schema decomposition.', status: 'needs-improvement', progress: 45, difficulty: 'Advanced', score: 45, isWeak: true }
    ]
  }
];

const initialGaps: LearningGap[] = [
  {
    id: 'g1',
    topicId: 't5',
    topicName: 'Loops',
    subjectName: 'Python Programming',
    score: 45,
    status: 'active',
    whyWeak: 'Multiple incorrect answers on range() bounds and break condition logic.',
    recommendedAction: 'Complete AI Reteaching module on Python Loops & take practice quiz.',
    detectedDate: 'Yesterday'
  },
  {
    id: 'g2',
    topicId: 't6',
    topicName: 'Functions',
    subjectName: 'Python Programming',
    score: 52,
    status: 'active',
    whyWeak: 'Confusion between default argument values and positional arguments.',
    recommendedAction: 'Revise function definitions and return statements in AI Tutor.',
    detectedDate: '2 days ago'
  }
];

const initialPath: LearningPathNode[] = [
  { id: 'np1', title: 'Python Basics', subtitle: 'Syntax & Setup', status: 'completed', order: 1 },
  { id: 'np2', title: 'Variables', subtitle: 'Types & Assigns', status: 'completed', order: 2 },
  { id: 'np3', title: 'Conditions', subtitle: 'If / Elif / Else', status: 'completed', order: 3 },
  { id: 'np4', title: 'Loops', subtitle: 'For & While Iteration', status: 'needs-improvement', isWeak: true, order: 4, topicId: 't5' },
  { id: 'np5', title: 'AI Reteaching', subtitle: 'Interactive Remedial', status: 'in-progress', order: 5 },
  { id: 'np6', title: 'Practice', subtitle: '3 Targeted Questions', status: 'locked', order: 6 },
  { id: 'np7', title: 'Re-test', subtitle: 'Score Validation', status: 'locked', order: 7 },
  { id: 'np8', title: 'Functions', subtitle: 'Def & Scope', status: 'locked', isWeak: true, order: 8, topicId: 't6' },
  { id: 'np9', title: 'Lists & Dictionaries', subtitle: 'Data Structures', status: 'locked', order: 9 },
  { id: 'np10', title: 'Mastery', subtitle: 'Python Certificate', status: 'locked', order: 10 }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('is_logged_in') === 'true';
  });

  const [userRole, setUserRoleState] = useState<UserRole>(() => {
    return (localStorage.getItem('user_role') as UserRole) || 'student';
  });

  const [profile, setProfile] = useState<StudentProfile>(() => {
    const saved = localStorage.getItem('student_profile');
    if (saved) return JSON.parse(saved);
    return userRole === 'faculty' ? initialFacultyProfile : initialProfile;
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>(() => {
    return userRole === 'faculty' ? 'faculty' : 'dashboard';
  });

  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('demo_subjects');
    return saved ? JSON.parse(saved) : initialSubjects;
  });

  const [learningGaps, setLearningGaps] = useState<LearningGap[]>(() => {
    const saved = localStorage.getItem('learning_gaps');
    return saved ? JSON.parse(saved) : initialGaps;
  });

  const [learningPath, setLearningPath] = useState<LearningPathNode[]>(() => {
    const saved = localStorage.getItem('learning_path');
    return saved ? JSON.parse(saved) : initialPath;
  });

  const [selectedSubject, setSelectedSubject] = useState<Subject>(subjects[0]);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(subjects[0].topics[4] || null);
  const [activeLanguage, setActiveLanguageState] = useState<Language>(profile.preferredLanguage || 'tanglish');
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [geminiApiKey, setGeminiApiKeyState] = useState<string>(() => {
    const envKey = (typeof import.meta !== 'undefined' && (import.meta as any).env && (import.meta as any).env.VITE_GEMINI_API_KEY) || '';
    return localStorage.getItem('gemini_api_key') || envKey || '';
  });

  useEffect(() => {
    if (geminiApiKey) {
      geminiService.setApiKey(geminiApiKey);
    }
  }, [geminiApiKey]);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isPodcastModalOpen, setIsPodcastModalOpen] = useState(false);
  const [savedNotes, setSavedNotes] = useState<any[]>([]);

  useEffect(() => {
    localStorage.setItem('student_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('user_role', userRole);
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem('demo_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('learning_gaps', JSON.stringify(learningGaps));
  }, [learningGaps]);

  useEffect(() => {
    localStorage.setItem('learning_path', JSON.stringify(learningPath));
  }, [learningPath]);

  const setUserRole = (role: UserRole) => {
    setUserRoleState(role);
    localStorage.setItem('user_role', role);
    if (role === 'faculty') {
      setProfile(initialFacultyProfile);
      setActiveTab('faculty');
      addToast('Faculty Dashboard Active', 'Switched to Teacher Command & Analytics View.', 'info');
    } else {
      setProfile(initialProfile);
      setActiveTab('dashboard');
      addToast('Student Mode Active', 'Switched to Student Learning View.', 'info');
    }
  };

  const setActiveLanguage = (lang: Language) => {
    setActiveLanguageState(lang);
    setProfile(prev => ({ ...prev, preferredLanguage: lang }));
    addToast('Language Updated', `Preferred interaction language set to ${lang === 'tanglish' ? 'Tanglish' : lang === 'ta' ? 'தமிழ்' : 'English'}.`, 'info');
  };

  const setGeminiApiKey = (key: string) => {
    setGeminiApiKeyState(key);
    geminiService.setApiKey(key);
    if (key.trim()) {
      addToast('Gemini API Connected', 'Live Gemini model active for questions, tutoring, and quiz generation!', 'success');
    } else {
      addToast('Standard AI Mode Active', 'Using pre-loaded intelligent academic AI engine.', 'info');
    }
  };

  const login = (name: string, email: string, course: string, role: UserRole = 'student') => {
    setUserRoleState(role);
    localStorage.setItem('user_role', role);
    const newProfile = role === 'faculty'
      ? { ...initialFacultyProfile, name, email, course }
      : { ...initialProfile, name, email, course };
    setProfile(newProfile);
    setIsLoggedIn(true);
    localStorage.setItem('is_logged_in', 'true');
    setActiveTab(role === 'faculty' ? 'faculty' : 'dashboard');
    addToast('Welcome Back!', `Logged in as ${name} (${role === 'faculty' ? 'Teacher' : 'Student'})`, 'success');
  };

  const loginAsDemo = () => {
    setUserRoleState('student');
    localStorage.setItem('user_role', 'student');
    setProfile(initialProfile);
    setIsLoggedIn(true);
    localStorage.setItem('is_logged_in', 'true');
    setActiveTab('dashboard');
    addToast('Student Portal Active', 'Welcome Safrin Nisha! Student Portal loaded.', 'success');
  };

  const loginAsFacultyDemo = () => {
    setUserRoleState('faculty');
    localStorage.setItem('user_role', 'faculty');
    setProfile(initialFacultyProfile);
    setIsLoggedIn(true);
    localStorage.setItem('is_logged_in', 'true');
    setActiveTab('faculty');
    addToast('Faculty Portal Active', 'Welcome Dr. Rajesh Kumar! Teacher Command Center loaded.', 'success');
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('is_logged_in');
  };

  const addToast = (title: string, message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const startRemedialLearning = (topicId: string = 't5') => {
    const topic = selectedSubject.topics.find(t => t.id === topicId) || selectedSubject.topics[4];
    setSelectedTopic(topic);
    setActiveTab('reteaching');
    addToast('AI Remedial Reteaching', `Starting simple breakdown for ${topic.title}.`, 'info');
  };

  const completePractice = () => {
    setActiveTab('retest');
    addToast('Practice Complete!', 'Proceeding to targeted Re-test quiz to measure score improvement.', 'success');
  };

  const completeRetest = (newScore: number = 84) => {
    setSubjects(prev => prev.map(s => {
      if (s.id === 'python') {
        const updatedTopics = s.topics.map(t => {
          if (t.id === 't5') {
            return {
              ...t,
              status: 'completed' as ConceptStatus,
              progress: 100,
              score: newScore,
              isWeak: false
            };
          }
          if (t.id === 't6') {
            return {
              ...t,
              status: 'in-progress' as ConceptStatus,
              isWeak: true
            };
          }
          return t;
        });
        return {
          ...s,
          progress: 84,
          completedTopics: 5,
          currentTopic: 'Functions',
          recommendedTopic: 'Lists',
          topics: updatedTopics
        };
      }
      return s;
    }));

    setLearningGaps(prev => prev.map(g => {
      if (g.topicId === 't5') {
        return {
          ...g,
          status: 'resolved',
          score: newScore,
          previousScore: 45,
          resolvedDate: 'Just now'
        };
      }
      return g;
    }));

    setLearningPath(prev => prev.map(node => {
      if (node.id === 'np4') return { ...node, status: 'completed', isWeak: false };
      if (node.id === 'np5') return { ...node, status: 'completed' };
      if (node.id === 'np6') return { ...node, status: 'completed' };
      if (node.id === 'np7') return { ...node, status: 'completed' };
      if (node.id === 'np8') return { ...node, status: 'in-progress', isWeak: true };
      return node;
    }));

    setProfile(prev => ({
      ...prev,
      overallProgress: 84,
      conceptsMastered: 19,
      quizAccuracy: 84,
      learningGapsCount: 1
    }));

    triggerConfetti();
    addToast('Learning Gap Resolved! 🎉', `Loops score improved from 45% to ${newScore}%. Functions topic unlocked!`, 'success');
  };

  const resetDemoData = () => {
    setUserRoleState('student');
    localStorage.setItem('user_role', 'student');
    setProfile(initialProfile);
    setSubjects(initialSubjects);
    setLearningGaps(initialGaps);
    setLearningPath(initialPath);
    setActiveTab('dashboard');
    addToast('Learning Data Reset', 'Reset all learning data to curriculum baseline.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        login,
        loginAsDemo,
        loginAsFacultyDemo,
        logout,
        activeTab,
        setActiveTab,
        userRole,
        setUserRole,
        profile,
        setProfile,
        subjects,
        learningGaps,
        learningPath,
        selectedSubject,
        setSelectedSubject,
        selectedTopic,
        setSelectedTopic,
        activeLanguage,
        setActiveLanguage,
        toasts,
        addToast,
        removeToast,
        geminiApiKey,
        setGeminiApiKey,
        isVoiceModalOpen,
        setIsVoiceModalOpen,
        isPodcastModalOpen,
        setIsPodcastModalOpen,
        savedNotes,
        setSavedNotes,
        startRemedialLearning,
        completePractice,
        completeRetest,
        resetDemoData,
        resetLearningData: resetDemoData,
        triggerConfetti
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
