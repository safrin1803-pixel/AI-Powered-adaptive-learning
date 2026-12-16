export type Language = 'en' | 'ta' | 'tanglish';

export type ConceptStatus = 'completed' | 'in-progress' | 'needs-improvement' | 'locked' | 'mastered';
export type QuestionDifficulty = 'EASY' | 'MEDIUM' | 'HARD';
export type UserRole = 'student' | 'faculty';

export interface StudentProfile {
  name: string;
  email: string;
  course: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  preferredLanguage: Language;
  streakDays: number;
  overallProgress: number;
  quizAccuracy: number;
  conceptsMastered: number;
  learningGapsCount: number;
}

export interface TopicDetail {
  simpleExplanation: string;
  detailedExplanation: string;
  keyPoints: string[];
  examples: string[];
  analogy: string;
  advantages: string[];
  disadvantages: string[];
  applications: string[];
  commonMistakes: string[];
  interviewQuestions: string[];
  examPoints: string[];
  quickRevision: string;
}

export interface Topic {
  id: string;
  subjectId: string;
  unitId?: string;
  title: string;
  description: string;
  status: ConceptStatus;
  progress: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  score?: number;
  isWeak?: boolean;
  details?: TopicDetail;
}

export interface Unit {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  topics: Topic[];
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  iconName: string;
  progress: number;
  completedTopics: number;
  totalTopics: number;
  currentTopic: string;
  recommendedTopic: string;
  units?: Unit[];
  topics: Topic[];
}

export interface QuizQuestion {
  id: string;
  subjectId: string;
  topicId: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  concept: string;
  difficulty: QuestionDifficulty;
}

export interface RootCauseAnalysis {
  rootConcept: string;
  weakConcept: string;
  errorPattern: string;
  remedialContent: string;
}

export interface LearningGap {
  id: string;
  topicId: string;
  topicName: string;
  subjectName: string;
  score: number;
  status: 'active' | 'resolved';
  whyWeak: string;
  recommendedAction: string;
  detectedDate: string;
  resolvedDate?: string;
  previousScore?: number;
  rootCause?: RootCauseAnalysis;
}

export interface LearningPathNode {
  id: string;
  title: string;
  subtitle: string;
  status: ConceptStatus;
  isWeak?: boolean;
  order: number;
  topicId?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  language?: Language;
  topicContext?: string;
  isVoiceInput?: boolean;
}

export interface ToastNotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
}

export interface VivaQuestion {
  id: string;
  question: string;
  concept: string;
  hint: string;
  idealAnswer: string;
}

export interface ClassStudentData {
  id: string;
  name: string;
  rollNo: string;
  progress: number;
  weakConcept: string;
  lastActive: string;
  status: 'Needs Help' | 'On Track' | 'Top Performer';
  topicScores?: Record<string, number>;
}

// ==========================================
// NEW ADAPTIVE EDUCATION EXTENSIONS
// ==========================================

export interface StudyNote {
  id: string;
  subjectId: string;
  subjectName: string;
  topicId: string;
  topicTitle: string;
  language: Language;
  difficulty: QuestionDifficulty;
  shortNotes: string[];
  detailedNotes: string;
  definitions: { term: string; definition: string }[];
  keyConcepts: string[];
  examples: string[];
  formulas?: string[];
  examPoints: string[];
  commonMistakes: string[];
  interviewQuestions: string[];
  quickRevision: string;
  savedAt: string;
}

export interface PDFDocument {
  id: string;
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  executiveSummary: string;
  importantConcepts: string[];
  keyDefinitions: { term: string; definition: string }[];
  formulas: string[];
  examPoints: string[];
  shortNotes: string[];
  generatedQuestions: string[];
  extractedText: string;
}

export interface PDFChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface KnowledgeGraphNode {
  id: string;
  label: string;
  category: string;
  status: ConceptStatus;
  mastery: number;
  prerequisites: string[];
  dependents: string[];
  recommendedOrder: number;
}

export interface KnowledgeGraphEdge {
  from: string;
  to: string;
  relation: string;
}

export interface LearningPersona {
  conceptUnderstanding: number; // 0-100
  problemSolving: number;      // 0-100
  recall: number;              // 0-100
  application: number;         // 0-100
  vivaConfidence: number;      // 0-100
  preferredStyle: string;      // e.g. "Example-based + visual + short explanations"
  preferredLanguage: Language;
  speed: 'Steady' | 'Fast' | 'Deep Reader';
}

export interface SpacedRevisionItem {
  id: string;
  topicId: string;
  topicTitle: string;
  subjectName: string;
  dueDate: string;
  intervalDays: number;
  mastery: number;
  status: 'due' | 'upcoming' | 'completed';
  quizQuestions: QuizQuestion[];
}

export interface MiniProject {
  id: string;
  title: string;
  subjectName: string;
  topicTitle: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  problemStatement: string;
  objective: string;
  requirements: string[];
  datasetUrl?: string;
  tasks: { step: number; title: string; description: string; hint: string }[];
  expectedOutput: string;
  vivaQuestions: string[];
  completed: boolean;
}

export interface ReadinessScore {
  overall: number; // 0-100
  conceptMastery: number;
  problemSolving: number;
  recall: number;
  coding: number;
  viva: number;
  status: 'Exam Ready' | 'Nearly Ready' | 'Needs Revision' | 'At Risk';
}

export interface RemedialAssignment {
  id: string;
  studentId: string;
  studentName: string;
  topicId: string;
  topicTitle: string;
  assignedDate: string;
  beforeScore: number;
  afterScore?: number;
  status: 'Pending' | 'Completed';
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  type: 'diagnostic' | 'learning' | 'quiz' | 'gap' | 'remediation' | 'practice' | 'retest' | 'improvement';
  score?: number;
  details: string;
}
