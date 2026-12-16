# AI-Powered Adaptive Learning & Faculty Management System

A dual-engine intelligent educational platform combining **Google Gemini LLM** with a deterministic **Adaptive Learning Engine** for personalized student learning, root-cause gap diagnosis, interactive assessments, and real-time faculty analytics.

## Key Features

### Student Modules
- **Student Dashboard & AI Readiness Score**: Tracks overall readiness, concept mastery, daily streak, learning persona, and targeted recommendations.
- **AI Subject Explorer**: Hierarchical learning (`Subject → Unit → Topic`) with simple/detailed explanations, code examples, real-world analogies, pros & cons, interview questions, exam points, and quick revision in **English, Tamil, and Tanglish**.
- **AI Study Notes Generator & PDF Smart Summarizer**: Generates structured notes/formulas and extracts summaries from uploaded PDFs with interactive **Chat with PDF**.
- **Root-Cause Diagnostic & Adaptive Quiz Engine**: Maps performance gaps across four stages (`Root Concept → Weak Concept → Error Pattern → Remedial Content`) with adaptive Easy/Medium/Hard quizzes.
- **Visual Knowledge Graph & Spaced Revision**: Color-coded prerequisite dependency graph and Ebbinghaus-based spaced repetition schedules (Day 1, 3, 7, 14, 30).
- **Socratic AI Code Mentor & Mock Viva**: Guided hints with complexity feedback and voice-enabled mock viva evaluation.
- **Voice AI Tutor & AI Chat Tutor**: Multilingual voice and text Q&A with instant smart fallback.

### Faculty Modules
- **Class Learning Gap Heatmap**: Real-time Students × Topics mastery matrix.
- **At-Risk Student Classifier & 1-Click Remedial Broadcast**: Identifies struggling students and dispatches targeted assignments.
- **Faculty AI Copilot**: Conversational analytics assistant for class performance insights.

## Tech Stack
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS
- **Icons**: Lucide React
- **AI & PDF**: `@google/genai`, `pdfjs-dist`, Web Speech API

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional for live Gemini responses)**
   ```bash
   cp .env.example .env
   ```
   Add your Gemini API key in `.env`:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```
   *(The platform also includes an instant built-in academic engine fallback when offline or without an API key.)*

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```
