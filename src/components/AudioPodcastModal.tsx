import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speech';
import {
  Play,
  Pause,
  X,
  Radio,
  Volume2,
  Download,
  Clock,
  BookOpen,
  Headphones
} from 'lucide-react';
import type { Language } from '../types';

interface AudioPodcastModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AudioPodcastModal: React.FC<AudioPodcastModalProps> = ({ isOpen, onClose }) => {
  const { activeLanguage, setActiveLanguage } = useApp();
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<string>('loops');
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);

  if (!isOpen) return null;

  const podcastEpisodes: Record<string, {
    title: string;
    duration: string;
    category: string;
    script: {
      tanglish: string;
      ta: string;
      en: string;
    };
  }> = {
    loops: {
      title: 'Python Loops & Flow Control Deep Dive',
      duration: '4.5 mins',
      category: 'Python Programming',
      script: {
        tanglish: `Vanakkam friends! Welcome to today's in-depth Computer Science Audio Podcast! Innaiku namba topic: Python Loops and Control Flow.

1. Real-World Analogy:
First, loop na ennanu oru simple analogy paapom. Supermarket-la billing counter-la cashier cart-la ulla each product-ah scan pannuvaaru. Cart-la 20 items irundha, 20 times scan panra process repeat aagum, cart empty aagura varaikum! Idhu dhaan loop-oda core logic. Orey task-ah manual-ah repeat pannaama, computer kitta automated-ah N times execute panna command kodukrom.

2. For Loop vs While Loop:
Python-la two primary loops irukku:
Mudhalavadhu, 'For Loop'. Namakku sequence length or range therinjikitta, 'for i in range(1, 10)' nu iterate pannalam. Inga range(start, stop, step) bounds romba mukkiyam. Stop boundary eppovume exclusive - adhavaadhu range(1, 5) kodutha 1, 2, 3, 4 thaan run aagum, 5 varaadhu! Idhu dhaan students adikkadi panra common mistake.
Rendavadhu, 'While Loop'. Oru condition True-ah irukura varaikum repeat aagum. Aana condition terminate aaga increment counter marandhuta, infinite loop aagi system freeze aagidum.

3. Break vs Continue:
Loop execution-la control transfer panna:
- Break: Loop-ah total-ah terminate panni veliya vandhudum.
- Continue: Current iteration-ah skip panni direct-ah next item-ku pogum.

4. Exam & Viva Takeaways:
Exam-la viva examiner kekka koodiya primary question: "When would you prefer While loop over For loop?" Unga answer: Iteration count munnaadiye therinja For loop use pannuvom, dynamic condition-based stop criteria irundha While loop use pannuvom!`,

        ta: `வணக்கம் நண்பர்களே! இன்றைய கணினி அறிவியல் விரிவான ஆடியோ பாட்காஸ்டிற்கு அன்புடன் வரவேற்கிறோம். இன்றைய தலைப்பு: பைதான் லூப்ஸ் மற்றும் கட்டுப்பாட்டு பாய்வு.

1. நடைமுறை உதாரணம்:
சூப்பர் மார்க்கெட் பில்லிங் கவுண்டரில் உள்ள கேஷியர், கூடையில் உள்ள ஒவ்வொரு பொருளையும் வரிசையாக ஸ்கேன் செய்வதை நினைத்துப் பாருங்கள். கூடை காலியாகும் வரை ஒரே செயல்முறை மீண்டும் மீண்டும் நடைபெறும். இதேபோல், ஒரு குறிப்பிட்ட குறியீட்டுத் தொகுதியை பல முறை மீண்டும் இயக்க லூப் பயன்படுகிறது.

2. ஃபார் லூப் மற்றும் வைல் லூப்:
- ஃபார் லூப் (For Loop): தொடர் உருப்படிகள் அல்லது ரேஞ்ச் (Range) மூலம் இயக்கப்படுகிறது. range(start, stop) என்பதில் 'stop' எல்லை கணக்கில் வராது என்பதை நினைவில் கொள்ளவும்.
- வைல் லூப் (While Loop): ஒரு நிபந்தனை உண்மையாக இருக்கும் வரை இயங்கும். முடிவு நிபந்தனை சரியாக அமையாவிட்டால் முடிவிலி லூப் (Infinite Loop) உருவாகும் அபாயம் உண்டு.

3. தேர்வு குறிப்புகள்:
தேர்வுகளில் break மற்றும் continue ஆகியவற்றின் வித்தியாசங்கள் அடிக்கடி கேட்கப்படுகின்றன. break மொத்த லூப்பையும் நிறுத்தும்; continue நடப்பு சுற்றை மட்டும் தவிர்த்து அடுத்த சுற்றுக்கு செல்லும்.`,

        en: `Welcome listeners to today's comprehensive Computer Science Deep Dive podcast! Today's focal topic is Python Loops and Control Flow Architecture.

1. Real-World Analogy:
Think of an automated parcel sorting conveyor belt at a logistics warehouse. Every incoming package is inspected, stamped, and sorted until the queue is completely empty. Instead of manually writing duplicate code for each item, loops provide computational iteration efficiency.

2. For Loops vs While Loops:
Python offers two fundamental looping constructs:
First, the For Loop iterates over iterable objects like lists, tuples, dictionaries, or generated numeric sequences via range(start, stop, step). Remember that Python range bounds are half-open intervals: the stop boundary is always exclusive.
Second, the While Loop continues execution as long as its logical condition evaluates to True. Always ensure that the loop invariant state transitions toward a termination condition, otherwise runtime execution encounters an infinite loop.

3. Control Transfer:
- The 'break' statement terminates the innermost loop immediately.
- The 'continue' statement bypasses the remaining body of the current iteration and advances the counter to the next cycle.

4. Viva & Technical Interview Insights:
Interviewers frequently ask for time complexity bounds. A single loop over N elements runs in linear O(N) time, whereas nested loops over independent dimensions run in quadratic O(N squared) time!`
      }
    },

    datastructures: {
      title: 'Data Structures: Stack vs Queue Mastery',
      duration: '5 mins',
      category: 'Data Structures & Algorithms',
      script: {
        tanglish: `Vanakkam engineers! Welcome to today's Data Structures episode on Stack vs Queue!

1. Stack Architecture (LIFO):
Stack-oda core principle LIFO - Last In, First Out!
Real-world example: Oru wedding hall-la plates stack panni vechirukkanga. Catering master kadhaisiya mela vecha plate-ah thaan guest first eduppanga.
Software systems-la Stack engellaam use aagudhu theriyuma?
First, unga code editor-la Ctrl+Z (Undo operation). Neenga kadhaisiya type panna action thaan first undo aagum.
Rendavadhu, Browser back button. Kadhaisiya visit panna URL stack top-la irukkum.
Moonavadhu, System Call Stack - recursion execute aagum podhu each function frame stack-la push aagum.
Core operations: Push (insert), Pop (remove), Peek (top element inspect). Constant time O(1)-la execute aagum!

2. Queue Architecture (FIFO):
Queue-oda principle FIFO - First In, First Out!
Real-world example: Cinema theater ticket counter or bus stand line. First line-la ninnu ticket vanguravaru thaan first veliya povaru.
Computer operating systems-la:
- CPU Task Scheduler: Multi-threading-la tasks Ready Queue-la FIFO order-la process aagum.
- Printer Spooling Buffer: Office printer-ku 5 documents sent aana, first sent aana document first print aagum.

3. Viva Checklist:
Examiner: "Can you implement a Queue using two Stacks?"
Answer: Yes! Oru stack-ah enqueue panna use pannuvom, innoru stack-ah dequeue panna use panni elements-ah reverse pannuvom!`,

        ta: `வணக்கம் பொறியாளர்களே! இன்றைய தரவு கட்டமைப்புகள் (Data Structures) விரிவான ஆடியோ பாடத்திற்கு வரவேற்கிறோம்: ஸ்டாக் மற்றும் கியூ.

1. ஸ்டாக் (Stack - LIFO):
கடைசியாக நுழைந்தது முதலில் வெளிவரும் (Last In First Out) கொள்கையின்படி செயல்படுகிறது. திருமண மண்டபத்தில் அடுக்கப்பட்ட தட்டுகளைப் போல, கடைசியாக வைக்கப்பட்ட தட்டு முதலில் எடுக்கப்படுகிறது. இணைய உலாவியின் பின்செல்லும் பொத்தான் (Back Button) மற்றும் செயலிழக்கச் செய்தல் (Undo) செயல்பாடுகளில் ஸ்டாக் பயன்படுகிறது.

2. கியூ (Queue - FIFO):
முதலில் நுழைந்தது முதலில் வெளிவரும் (First In First Out) கொள்கையின்படி செயல்படுகிறது. பேருந்து நிலையத்தில் வரிசையில் நிற்பது போல, முதலில் வந்தவர் முதலில் சேவை பெறுவார். கணினி அச்சுப்பொறி மற்றும் செயலிகளின் பணி ஒதுக்கீட்டில் (Task Scheduling) கியூ பயன்படுகிறது.

3. தேர்வு வினாக்கள்:
இரண்டு ஸ்டாக்குகளைப் பயன்படுத்தி ஒரு கியூவை உருவாக்க முடியுமா? ஆம், ஒரு ஸ்டாக்கில் உள்ளிட்டு, மற்றொரு ஸ்டாக்கில் மாற்றுவதன் மூலம் கியூ செயல்பாட்டை அடைய முடியும்!`,

        en: `Hello engineers and computer scientists! Welcome to this Masterclass episode covering fundamental linear data structures: Stacks versus Queues.

1. Stack Mechanics (LIFO):
The Stack data structure operates strictly on the Last-In, First-Out principle. The element added most recently is the first to be retrieved.
Key Computational Applications:
- Memory Management: Function call stack execution frames during recursive routine invocations.
- Expression Parsing: Infix to postfix arithmetic conversion and balanced bracket validation.
- Undo/Redo buffers in text editors and browser history navigation.
Primary primitives include Push, Pop, and Peek, all running in deterministic O(1) constant time complexity.

2. Queue Mechanics (FIFO):
The Queue data structure operates on the First-In, First-Out principle, preventing starvation and maintaining fair temporal order.
Key Operating System Applications:
- CPU Process Scheduling: Ready queues managing multithreaded process state transitions.
- Peripheral Buffering: Printer spoolers and asynchronous I/O request channels.
- Breadth-First Search (BFS) graph traversal algorithms.

3. Key Interview Questions:
"How do you implement a Queue using two Stacks?" The solution involves buffering pushes into an input stack, and lazily popping from an output stack, yielding amortized O(1) performance!`
      }
    },

    genai: {
      title: 'Generative AI & LLM Architecture Foundations',
      duration: '4.5 mins',
      category: 'Artificial Intelligence',
      script: {
        tanglish: `Vanakkam AI learners! Innaiku modern tech industry-aye revolutionise panra Generative AI and Large Language Models pathi paapom!

1. Traditional AI vs Generative AI:
Traditional Discriminative AI na classification models (e.g., indha photo Cat-ah Dog-ah nu detect panradhu, or email Spam-ah Inbox-ah nu solradhu).
Aana Generative AI na pudhusa brand-new content create panra capability! Adhavaadhu new code write pannum, stories compose pannum, images create pannum.

2. Large Language Models (LLM) Working Principle:
ChatGPT, Google Gemini ellam epdi work aagudhu?
- Tokenization: Sentence-ah direct-ah read pannaadhu. Words-ah small token chunks-ah divide panni numerical vectors-ah mathum.
- Next Token Prediction: Billions of parameters moolama train aagi, "The capital of Tamil Nadu is..." nu input kodutha, next token "Chennai" varradhukku 99% probability irukku nu predict pannum!
- Temperature Parameter: Temperature 0 kodutha strict deterministic factual answers tharum. Temperature 0.8 kodutha creative imaginative answers tharum.

3. Prompt Engineering Best Practices:
Zero-shot prompting (direct question) vida, Few-shot prompting (2 examples koduthu ketpathu) romba accurate results tharum!`,

        ta: `வணக்கம் AI ஆர்வலர்களே! இன்றைய தலைப்பு: ஜெனரேட்டிவ் AI மற்றும் பெரிய மொழி மாதிரிகள் (Large Language Models).

1. பாரம்பரிய AI மற்றும் Generative AI வித்தியாசம்:
பாரம்பரிய AI மாதிரிகள் வகைப்படுத்துதல் (Classification) பணிகளைச் செய்கின்றன. ஆனால் Generative AI புதிய உள்ளடக்கம், உரை, படங்கள் மற்றும் குறியீடுகளை தாமாகவே உருவாக்கும் திறன் கொண்டது.

2. மொழி மாதிரிகள் எவ்வாறு செயல்படுகின்றன:
உரையை டோக்கன்களாக (Tokens) பிரித்து, அடுத்த சாத்தியமான சொல்லை நிகழ்தகவு (Probability) அடிப்படையில் கணிக்கிறது. இதற்காக டிரான்ஸ்பார்மர் கட்டமைப்பு மற்றும் சுய-கவனம் (Self-Attention) பயன்படுத்தப்படுகிறது.`,

        en: `Welcome AI practitioners to today's episode exploring Generative AI and Large Language Model architectures!

1. Discriminative vs Generative Paradigms:
Discriminative models learn boundary surfaces to categorize data into classes P(Y given X). Generative models capture underlying joint probability distributions P(X, Y) or P(X), enabling the synthesis of entirely novel high-dimensional data including source code, academic text, and imagery.

2. Autoregressive Language Modeling:
Modern foundation models like Gemini and GPT operate autoregressively. Input prompts are tokenized into subword representations, projected into dense embedding spaces, and processed through multi-layer Transformer decoders to predict normalized categorical probability distributions over next-token vocabulary.
The Temperature hyperparameter scales the logits prior to Softmax: low temperatures yield deterministic responses, while higher temperatures introduce diversity.

3. Practical Prompt Engineering:
Techniques like Chain-of-Thought (CoT) prompting and Few-Shot conditioning substantially reduce hallucination rates by providing structured intermediate reasoning steps.`
      }
    },

    transformers: {
      title: 'Transformers & Self-Attention Explained',
      duration: '5 mins',
      category: 'Deep Learning',
      script: {
        tanglish: `Vanakkam deep learning enthusiasts! Welcome to the Transformers and Self-Attention Mechanism podcast episode!

1. Why Transformers Replaced RNNs:
2017-ku munnaadi NLP-la RNN (Recurrent Neural Networks) and LSTM use pannom. Aana RNN-la two major problems irundhuchu:
First, sequential processing - word by word thaan read panna mudiyum, parallel GPU computation panna mudiyadhu.
Rendavadhu, Vanishing Gradient problem - long paragraph irundha first sentence-oda context kadhaisi sentence varaikum maintain aagaadhu.

2. The "Attention Is All You Need" Revolution:
Transformers sequential dependency-ah remove panni, entire sentence-ah parallel-ah GPU-la process pannuthu!
Core mechanism: Self-Attention.
Oru sentence-la each word matha ella words kooda communicate panni dynamic weight score calculate pannum.
Example: "The animal didn't cross the street because IT was too tired."
Inga 'IT' animal-ah kurikkudha or street-ah kurikkudha? Self-Attention mechanism 'IT' word-ku 'animal' kooda highest attention weight assign panni context-ah perfect-ah purinjikkum!

3. Query, Key, and Value (Q, K, V):
Database search mari:
- Query: Neenga search panra request
- Key: Index catalog titles
- Value: Actual content!
Attention Formula: Softmax of (Q multiplied by K transpose divided by root of dimension) into Value!`,

        ta: `வணக்கம் நரம்பியல் வலைப்பின்னல் ஆய்வாளர்களே! இன்றைய தலைப்பு: டிரான்ஸ்ஃபார்மர் மற்றும் செல்ஃப்-அட்டென்ஷன் பொறிமுறை.

1. RNN-க்கு மாற்றாக டிரான்ஸ்ஃபார்மர் ஏன் வந்தது?
பழைய RNN மாதிரிகளில் வாக்கியங்களை வரிசையாக மட்டுமே படிக்க முடிந்தது மற்றும் நீண்ட வாக்கியங்களில் முந்தைய தகவல்களை நினைவில் வைக்க முடியவில்லை.

2. செல்ஃப்-அட்டென்ஷன் பொறிமுறை:
முழு வாக்கியத்தையும் ஒரே நேரத்தில் பகுப்பாய்வு செய்து, ஒவ்வொரு சொல்லுக்கும் மற்ற சொற்களோடு உள்ள தொடர்பை கணக்கிடுகிறது. Query, Key, Value என்ற மூன்று திசையன்களைப் பயன்படுத்தி துல்லியமான சூழல் புரிதலை உருவாக்குகிறது.`,

        en: `Welcome deep learning researchers to this technical exploration of Transformers and Scaled Dot-Product Attention mechanisms!

1. Architectural Bottlenecks of Recurrence:
Prior to the breakthrough 2017 paper 'Attention Is All You Need', sequence modeling relied on Recurrent Neural Networks (RNNs) and LSTMs. RNNs suffered from sequential O(N) training bottlenecks, preventing effective GPU parallelization, alongside catastrophic forgetting across long context horizons.

2. The Self-Attention Engine:
Transformers discard recurrence entirely. In a Self-Attention layer, every input token projects into three dense spaces: Query (Q), Key (K), and Value (V).
Dot-product interactions between Query and Key vectors generate affinity matrices representing how strongly tokens should attend to one another.
Scaled by the square root of projection dimension d_k to stabilize gradients against Softmax saturation, the output is computed as: Softmax(Q K^T / sqrt(d_k)) V.

3. Positional Encoding & Multi-Head Projections:
Because self-attention is permutation-equivariant, sinusoidal or learned Positional Encodings inject token order information. Multi-Head Attention allows the model to jointly attend to information from different representation subspaces concurrently.`
      }
    },

    functions: {
      title: 'Python Functions & Clean Code Architecture',
      duration: '4 mins',
      category: 'Python Programming',
      script: {
        tanglish: `Vanakkam developers! Welcome to Python Functions and Clean Code architecture audio podcast!

1. Why Functions Matter:
Software engineering-la DRY principle - "Don't Repeat Yourself" nu solluvom. Orey calculation or data formatting code-ah 10 idathula duplicate pannaama, oru single function-la bundle panni reusable-ah call panrom.

2. Syntax & Return Statements:
Python-la function declare panna 'def' keyword use pannuvom.
Function-la 'return' keyword kodutha result value output-ah caller-ku tharum. Return statement illana Python default-ah 'None' tharum!

3. Advanced Parameters:
- Default Arguments: def connect(host="localhost", port=3306)
- *args: Variable number of positional arguments-ah tuple-ah capture pannum.
- **kwargs: Arbitrary keyword arguments-ah dictionary-ah capture pannum.

4. Scope Hierarchy (LEGB Rule):
Python variable name-ah thedum podhu 4 levels check pannum:
L - Local (function kulla irukkum variables)
E - Enclosing (nested function parent scope)
G - Global (module level variables)
B - Built-in (Python reserved names like print, len, range).`,

        ta: `வணக்கம் மென்பொருள் உருவாக்குநர்களே! இன்றைய தலைப்பு: பைதான் சார்புகள் மற்றும் தூய குறியீட்டு வடிவமைப்பு.

1. சார்புகளின் முக்கியத்துவம்:
குறியீட்டை மீண்டும் மீண்டும் எழுதாமல், ஒரு முறை எழுதி பல முறை பயன்படுத்த functions பயன்படுகின்றன.

2. LEGB விதிமுறை (Variable Scope):
Local, Enclosing, Global, மற்றும் Built-in என்ற நான்கு நிலைகளில் மாறிகளின் பயன்பாட்டு எல்லை தீர்மானிக்கப்படுகிறது. *args மற்றும் **kwargs மூலம் நெகிழ்வான உள்ளீடுகளை ஏற்க முடியும்.`,

        en: `Welcome software engineers to today's study on Python Functions and Modular Code Design!

1. The Single Responsibility Principle:
Functions represent discrete, encapsulated units of execution designed around the DRY (Don't Repeat Yourself) axiom. A well-designed function takes defined inputs, executes bounded deterministic transformations, and returns explicit results without unintended global side effects.

2. Advanced Parameter Mechanics:
- Positional-only vs Keyword-only arguments denoted by '/' and '*'.
- Varargs (*args) packaging variable positional inputs into an immutable tuple.
- Keyword args (**kwargs) collecting arbitrary named arguments into a dictionary.

3. The LEGB Scope Resolution Protocol:
Names are resolved hierarchically starting from Local scope, expanding to Enclosing scopes in closures, inspecting Global module namespaces, and finally falling back to Built-in identifiers.`
      }
    },

    sql: {
      title: 'Database Normalization & SQL Query Tuning',
      duration: '5 mins',
      category: 'Database Management Systems',
      script: {
        tanglish: `Vanakkam database architects! Welcome to Database Normalization & SQL Query Tuning podcast!

1. ACID Properties Explained:
Relational databases (MySQL, PostgreSQL) transactions maintain 4 critical guarantees:
- Atomicity: "All or Nothing". Bank transfer-la account A-la debited aagi, account B-la credited aaganum. Naduvula system crash aana full transaction rollback aagidum!
- Consistency: Database integrity constraints violate aagaadhu.
- Isolation: Concurrent transactions separate-ah run aagum.
- Durability: Transaction commit aana power cut aanaalum data safe-ah disk-la persist aagidum!

2. Normalization Forms:
Redundancy-ah avoid panna normalization panrom:
- 1NF: Each column atomic single value hold pannanum. No multiple phone numbers in single row!
- 2NF: 1NF satisfy panni, no partial dependencies (every non-key column fully dependent on composite primary key).
- 3NF: No transitive dependencies (A determines B, B determines C na, C-ah separate table-ku move pannanum).

3. Query Tuning Tip:
WHERE condition-la frequent-ah filter panra foreign key and lookup columns-ku B-Tree Indexes create pannunga. Table scan O(N) avoid aagi Index scan O(log N) fast speed kedaikkum!`,

        ta: `வணக்கம் தரவுத்தள பொறியாளர்களே! இன்றைய தலைப்பு: தரவுத்தள இயல்பாக்கம் (Normalization) மற்றும் SQL உகப்பாக்கம்.

1. ACID பண்புகள்:
- அணுத்தன்மை (Atomicity): முழு பரிவர்த்தனையும் வெற்றிகரமாக முடிய வேண்டும் அல்லது முழுமையாக மீட்டமைக்கப்பட வேண்டும்.
- நிலைத்தன்மை (Consistency), தனிமைப்படுத்தல் (Isolation), மற்றும் நீடித்துழைக்கும் தன்மை (Durability).

2. இயல்பாக்கம் (1NF, 2NF, 3NF):
தரவு நகல் எடுப்பதை (Redundancy) தவிர்த்து, சேமிப்பக செயல்திறனை அதிகரிக்க இயல்பாக்கம் பயன்படுகிறது. அட்டவணைகளில் B-Tree குறியீடுகள் (Indexes) அமைப்பதன் மூலம் தேடல் வேகத்தை அதிகரிக்கலாம்.`,

        en: `Welcome database engineers to this master session on Relational Database Normalization and SQL Query Optimization!

1. The ACID Transaction Contract:
- Atomicity: Guarantees that multi-step transactional operations either commit completely or abort with total rollback state preservation.
- Consistency: Preserves all table constraints, foreign key invariants, and validation rules.
- Isolation: Ensures serialized or read-committed isolation levels to eliminate dirty reads and phantom rows.
- Durability: Guarantees committed transactions persist durably to non-volatile storage via write-ahead logging (WAL).

2. Normal Forms (1NF through 3NF):
- 1NF enforces scalar atomic attributes without nested repeating groups.
- 2NF eliminates partial functional dependencies on composite primary candidate keys.
- 3NF eliminates transitive dependencies (non-key attributes dependent on other non-key attributes).

3. Query Plan Tuning:
Analyze EXPLAIN outputs to eliminate costly Sequential Table Scans (O(N)), substituting them with Index Scans utilizing balanced B-Tree structures running in O(log N) lookup time.`
      }
    }
  };

  const currentEpisode = podcastEpisodes[selectedTopicId] || podcastEpisodes.loops;
  const activeScript = currentEpisode.script[activeLanguage] || currentEpisode.script.tanglish;

  const handleTogglePlay = () => {
    if (isPlaying) {
      speechService.stopSpeaking();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      speechService.speak(
        activeScript,
        activeLanguage,
        () => setIsPlaying(true),
        () => setIsPlaying(false),
        playbackSpeed
      );
    }
  };

  const handleSelectTopic = (topicId: string) => {
    speechService.stopSpeaking();
    setIsPlaying(false);
    setSelectedTopicId(topicId);
  };

  const handleDownloadScript = () => {
    const blob = new Blob([`${currentEpisode.title}\nCategory: ${currentEpisode.category}\nLanguage: ${activeLanguage.toUpperCase()}\n\n${activeScript}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedTopicId}_podcast_script.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-slate-900 border border-purple-500/30 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl text-white relative overflow-hidden max-h-[92vh] overflow-y-auto">
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-purple-600/20 rounded-full blur-2xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-purple-600/30">
              <Headphones className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Academic AI Audio Podcast Hub</h3>
              <p className="text-xs text-indigo-300">In-depth audio explanations in Tanglish, Tamil & English</p>
            </div>
          </div>
          <button
            onClick={() => {
              speechService.stopSpeaking();
              setIsPlaying(false);
              onClose();
            }}
            className="text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Episode Selector Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none">
          {Object.entries(podcastEpisodes).map(([id, ep]) => (
            <button
              key={id}
              onClick={() => handleSelectTopic(id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 flex-shrink-0 border ${
                selectedTopicId === id
                  ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-600/30'
                  : 'bg-slate-800/80 text-slate-400 border-slate-700 hover:text-white'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>{ep.title.split('&')[0].trim()}</span>
            </button>
          ))}
        </div>

        {/* Episode Player Card */}
        <div className="bg-gradient-to-br from-purple-950/70 via-slate-900 to-indigo-950/70 border border-purple-500/30 rounded-2xl p-5 mb-5 shadow-lg">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-md">
                  {currentEpisode.category}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {currentEpisode.duration}
                </span>
              </div>
              <h4 className="font-extrabold text-lg text-white">{currentEpisode.title}</h4>
            </div>

            {/* Play/Pause Button */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleTogglePlay}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-lg transform active:scale-95 cursor-pointer ${
                  isPlaying
                    ? 'bg-amber-400 text-slate-950 shadow-amber-400/30 animate-pulse'
                    : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-purple-600/30 hover:scale-105'
                }`}
              >
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
              </button>
            </div>
          </div>

          {/* Sound Wave & Status */}
          <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs">
            <div className="flex items-center gap-2 text-indigo-300">
              <Volume2 className={`w-4 h-4 ${isPlaying ? 'text-amber-400 animate-pulse' : 'text-slate-500'}`} />
              <span className="font-medium">
                {isPlaying ? 'Now Playing Podcast Audio...' : 'Audio Paused (Click Play to Listen)'}
              </span>
            </div>

            {/* Playback Speed Controls */}
            <div className="flex items-center gap-1 bg-slate-800/80 px-2 py-0.5 rounded-lg border border-slate-700/60 text-[11px]">
              <span className="text-slate-400 mr-1">Speed:</span>
              {[0.8, 1.0, 1.2, 1.5].map(spd => (
                <button
                  key={spd}
                  onClick={() => {
                    setPlaybackSpeed(spd);
                    if (isPlaying) {
                      speechService.speak(activeScript, activeLanguage, undefined, undefined, spd);
                    }
                  }}
                  className={`px-1.5 py-0.5 rounded font-bold ${
                    playbackSpeed === spd ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Language Switcher Bar */}
        <div className="flex items-center justify-between mb-3 text-xs">
          <span className="font-bold text-slate-300 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-purple-400" /> Podcast Script & Study Notes:
          </span>

          <div className="flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-xl border border-slate-700">
            {(['tanglish', 'ta', 'en'] as Language[]).map(lang => (
              <button
                key={lang}
                onClick={() => {
                  speechService.stopSpeaking();
                  setIsPlaying(false);
                  setActiveLanguage(lang);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  activeLanguage === lang
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {lang === 'tanglish' ? 'Tanglish' : lang === 'ta' ? 'தமிழ்' : 'English'}
              </button>
            ))}
          </div>
        </div>

        {/* Comprehensive Script Viewer */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 max-h-64 overflow-y-auto font-sans leading-relaxed text-xs text-slate-200 whitespace-pre-wrap select-text mb-4">
          {activeScript}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs">
          <span className="text-slate-400">
            🎧 Listen on travel or bus commute for rapid revision
          </span>

          <button
            onClick={handleDownloadScript}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-indigo-300 hover:text-white rounded-xl transition-colors font-semibold"
          >
            <Download className="w-3.5 h-3.5" /> Download Script
          </button>
        </div>
      </div>
    </div>
  );
};
