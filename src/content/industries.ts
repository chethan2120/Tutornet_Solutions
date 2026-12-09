import type { MediaKey } from "@/content/media";
import type { ShapeName } from "@/components/particles/shapes";

// Industry copy is taken word for word from the client's website content PDF
// (Industries tab and the AI / ML, Localization and EdTech industry pages).

export type Industry = {
  slug: "ai-ml" | "localization" | "edtech";
  code: string;
  title: string;
  short: string;
  tags: string[];
  shape: ShapeName;
  image: MediaKey;
  /** Search title (brand is appended) and meta description. */
  seo: { title: string; description: string };
  hero: {
    label: string;
    title: string;
    accent?: string;
    lead: string;
    explore: { label: string; href: string };
  };
};

export const industries: Industry[] = [
  {
    slug: "ai-ml",
    code: "01",
    title: "AI/ML",
    short: "AI technologies, intelligent systems and machine learning solutions for evolving business needs",
    tags: ["Generative AI", "Agentic AI", "Physical AI", "Creative AI", "Computer Vision", "Speech & Conversational AI", "NLP", "Multimodal AI"],
    shape: "network",
    image: "aiBrain",
    seo: { title: "AI/ML Data Services: Collection, Annotation & LLM Evaluation", description: "Data collection, annotation, LLM training and evaluation for generative, agentic, physical, speech and multimodal AI, from 150K+ contributors in 40+ languages" },
    hero: {
      label: "AI / ML",
      title: "Powering AI Innovation Through",
      accent: "Data, Language & Human Intelligence",
      lead: "We support AI and machine learning development through high-quality data collection, annotation, linguistic expertise and human-led evaluation across emerging AI technologies",
      explore: { label: "Explore Our Capabilities", href: "#technologies" },
    },
  },
  {
    slug: "localization",
    code: "02",
    title: "Localization",
    short: "Language-driven solutions enabling businesses and AI systems to work across languages, cultures and regions",
    tags: [
      "Multilingual AI Solutions",
      "Content Localization",
      "Speech Technology",
      "Multilingual NLP",
      "Multimedia Localization",
      "Code-Switching",
      "Regional Language Solutions",
      "Cross-Language AI Evaluation",
    ],
    shape: "rings",
    image: "conversation",
    seo: { title: "Localization & Multilingual Language Solutions", description: "Translation, transliteration, transcription, voice-over, subtitling and linguistic QA that adapt content to 40+ languages and the cultures behind them" },
    hero: {
      label: "Localization",
      title: "Localization &",
      accent: "Multilingual Language Solutions",
      lead: "We help businesses and AI teams adapt content, speech and language data for diverse linguistic and regional audiences, from content localization to multilingual AI data and linguistic evaluation, we support language solutions across Indian and global markets",
      explore: { label: "Explore Our Language Capabilities", href: "#languages" },
    },
  },
  {
    slug: "edtech",
    code: "03",
    title: "EdTech",
    short: "Digital education solutions supporting learning, academic content development and technology-enabled education",
    tags: ["Digital Learning", "Textbook Solutions", "Live Doubt Solving", "Curriculum Development", "Educational Content", "AI-Based Learning Support"],
    shape: "helix",
    image: "edtechScene",
    seo: { title: "Educational Content & EdTech Solutions", description: "Academic content, assessments, curriculum and digital learning materials for EdTech platforms, schools and learners, created and reviewed by subject experts" },
    hero: {
      label: "EdTech",
      title: "Educational Content &",
      accent: "EdTech Solutions",
      lead: "We support educational institutions, EdTech platforms and learning providers with structured educational content, academic solutions and digital learning resources, from curriculum development to interactive learning materials, we help make education more accessible, engaging and effective",
      explore: { label: "Explore Our Services", href: "#edtech-services" },
    },
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}

/* ---------------------------------------------------------------- AI / ML */

export const aiTechnologies = [
  {
    name: "Generative AI",
    subtitle: "Creating New Content Through AI",
    body: "Generative AI enables machines to create new content such as text, images, audio and videos based on learned patterns and user instructions, it powers applications that generate, transform and improve digital content",
    uses: [
      "Text and content generation",
      "AI image and video generation",
      "Audio and speech generation",
      "AI chatbots and virtual assistants",
      "Automated content creation",
      "Personalized content generation",
    ],
    support: [
      "Generative AI Training",
      "RLHF (Reinforcement Learning from Human Feedback)",
      "LLM Training & Evaluation",
      "Prompt Development & Engineering",
      "Human Evaluation & Response Assessment",
      "Data Relevance & Rating",
      "Content Moderation",
      "Bias Mitigation",
    ],
  },
  {
    name: "Agentic AI",
    subtitle: "Autonomous Decision-Making & Task Execution",
    body: "Agentic AI refers to intelligent systems that can plan, make decisions and execute multiple tasks to achieve specific objectives, these systems can interpret instructions, evaluate outcomes and adapt their actions with limited human intervention",
    uses: [
      "Autonomous AI agents",
      "Business workflow automation",
      "Customer support agents",
      "Research and information retrieval",
      "Task management systems",
      "Enterprise AI assistants",
    ],
    support: [
      "Prompt Development & Engineering",
      "Human Evaluation & Response Assessment",
      "Data Relevance & Rating",
      "LLM Training & Evaluation",
      "Data Validation & Quality Assurance",
      "Project & Workflow Management",
      "Operational Support",
    ],
  },
  {
    name: "Physical AI",
    subtitle: "AI Systems Interacting with the Physical World",
    body: "Physical AI enables machines and devices to interpret their surroundings and respond to real-world situations, it uses visual and other data inputs to support intelligent actions in robotics, autonomous systems and industrial environments",
    uses: [
      "Robotics and intelligent machines",
      "Autonomous vehicles",
      "Industrial automation",
      "Smart manufacturing",
      "Human-robot interaction",
      "Autonomous navigation",
    ],
    support: [
      "First-Person POV & Egocentric Recordings",
      "Head-Mounted & Wrist-Mounted Camera Recordings",
      "Household & Daily-Life Activity Recordings",
      "Commercial, Workplace & Industrial Activity Recordings",
      "Human-Object Interaction Recordings",
      "Human Activity, Object & Action Annotation",
      "Data Classification & Categorization",
      "Data Segmentation",
      "Data Validation & Quality Assurance",
    ],
  },
  {
    name: "Creative AI",
    subtitle: "AI-Powered Creative Content Production",
    body: "Creative AI uses artificial intelligence to generate, modify and enhance digital content, it supports creative processes across visual design, text, audio and video production",
    uses: [
      "AI-powered graphic design",
      "Image and visual content generation",
      "AI video creation and editing",
      "Automated content generation",
      "Creative content personalization",
      "Multilingual content creation",
    ],
    support: [
      "Digital Artwork & Illustration Collection",
      "Graphic Design & Creative Asset Collection",
      "Advertisement & Marketing Creative Datasets",
      "Animation & Motion Graphics Collection",
      "Audio, Voice & Sound Recordings",
      "Prompt-Based Content Collection",
      "Linguistic Quality Assurance (LQA)",
    ],
  },
  {
    name: "Computer Vision",
    subtitle: "Enabling Machines to Understand Visual Information",
    body: "Computer Vision enables AI systems to interpret and analyze images and videos, it helps machines identify objects, recognize patterns, classify visual information and understand activities within video content",
    uses: [
      "Image classification",
      "Object detection",
      "Image segmentation",
      "Video analysis",
      "Optical Character Recognition (OCR)",
      "Visual inspection",
      "Facial image analysis",
    ],
    support: [
      "Scanned & Handwritten Document Collection",
      "Invoices, Bills & Receipts",
      "Bank Statements & Financial Documents",
      "Medical Reports, Prescriptions & Forms",
      "Certificates, Product Labels & Signboards",
      "OCR Annotation, Object Labelling & Image Segmentation",
    ],
  },
  {
    name: "Speech & Conversational AI",
    subtitle: "Enabling Natural Human-Machine Communication",
    body: "Speech and Conversational AI enables machines to process spoken language and interact with users through natural conversations, it supports voice recognition, speech generation and multilingual conversational applications",
    uses: [
      "Automatic Speech Recognition (ASR)",
      "Text-to-Speech (TTS)",
      "AI voice assistants",
      "Conversational AI and chatbots",
      "Speaker diarization",
      "Speech analytics",
      "Multilingual speech systems",
      "Code-switching recognition",
    ],
    support: [
      "Scripted & Unscripted Speech Recordings",
      "Natural Conversation Datasets",
      "Multilingual & Regional Speech Data Collection",
      "Doctor–Patient & Customer–Agent Conversation Recordings",
      "Speech Transcription, Segmentation & Annotation",
      "Speaker Labelling, Linguistic Validation & Audio Quality Assurance",
    ],
  },
  {
    name: "NLP (Natural Language Processing)",
    subtitle: "Helping Machines Understand Human Language",
    body: "NLP enables computers to understand, interpret and process human language in written and spoken forms, it helps AI systems identify language patterns, extract information and understand the context of text",
    uses: [
      "Text classification",
      "Sentiment analysis",
      "Named Entity Recognition (NER)",
      "Machine translation",
      "Text summarization",
      "Information extraction",
      "Question answering",
      "Language understanding",
    ],
    support: [
      "Multilingual Text & Written Language Data Collection",
      "Code-Switched & Regional Language Text Datasets",
      "Text Classification & Categorization",
      "Named Entity & Text Annotation",
      "Translation, Transliteration & Linguistic Validation",
      "Text Relevance Rating, Human Evaluation & Content Moderation",
    ],
  },
  {
    name: "Multimodal AI",
    subtitle: "Understanding Multiple Data Formats Together",
    body: "Multimodal AI processes and connects different types of information, including text, images, audio and video, it enables AI systems to understand relationships between multiple data formats and interpret information in a broader context",
    uses: [
      "Image-text understanding",
      "Audio-video understanding",
      "Visual question answering",
      "Document understanding",
      "Multimodal AI assistants",
      "Cross-modal search",
      "Multimodal content generation",
    ],
    support: [
      "Image–Text Paired Dataset Collection",
      "Audio–Video Synchronized Data Collection",
      "Speech–Text Aligned Datasets",
      "Document, Image & Text-Based Data Collection",
      "Multimodal Data Annotation, Labelling & Segmentation",
      "Cross-Modal Data Validation & Quality Assurance",
    ],
  },
];

/** "AI / ML Industry Page Numbers" from the content doc. */
export const aiMlStats = [
  { value: "150K", label: "Contributors" },
  { value: "1M", label: "Datasets delivered" },
  { value: "10K+", label: "Transcribers" },
  { value: "4K+", label: "Audio hours monthly" },
];

/** The short list shown under "AI Technologies We Support". */
export const aiTechnologyList = [
  "Generative AI",
  "Agentic AI",
  "Physical AI",
  "Creative AI",
  "Computer Vision",
  "Speech and conversational AI",
  "NLP (Natural Language Processing)",
  "Multimodal AI",
];

/* ------------------------------------------------------------ Localization */

export const localizationLanguages = {
  label: "Languages We Support",
  title: "Connecting Languages, Cultures & Markets",
  lead: "We support multilingual projects across Indian and international languages, helping businesses localize content, collect language data and deliver linguistically accurate experiences for diverse audiences",
  indian: [
    "Hindi", "Bengali", "Kannada", "Dogri", "Bhojpuri", "Punjabi", "Odia", "Malayalam", "Konkani", "Chhattisgarhi", "Urdu",
    "Assamese", "Kashmiri", "Manipuri (Meitei)", "Haryanvi", "Gujarati", "Tamil", "Sindhi", "Nepali", "Maithili", "Marathi",
    "Telugu", "Sanskrit", "Santali", "Tulu",
  ],
  international: [
    "English", "Spanish", "French", "German", "Portuguese", "Italian", "Russian", "Dutch", "Polish", "Mandarin Chinese",
    "Japanese", "Korean", "Thai", "Vietnamese", "Indonesian", "Malay", "Bangladeshi", "Arabic", "Turkish", "Persian (Farsi)",
    "Hebrew", "Nepali",
  ],
  note: "Language availability, dialect coverage and resource capacity are confirmed for each project",
  more: "Other languages on Request",
};

export const localizationServices = [
  {
    title: "Translation & Transliteration",
    body: "Translation of documents, websites, applications and digital content across Indian and international languages, along with script conversion while preserving the original meaning, tone and pronunciation",
  },
  {
    title: "Transcription",
    body: "Conversion of audio and video recordings into accurate written text across different languages, dialects and regional variations",
  },
  {
    title: "Accessibility & Alt Text",
    body: "Creating descriptive alt text for images, graphics, charts and other visual content to improve accessibility for screen-reader users and visually impaired audiences",
  },
  {
    title: "Content Localization",
    body: "Adapting websites, applications, documents and marketing materials to suit the language, cultural context and preferences of target audiences",
  },
  {
    title: "Multimedia Localization",
    body: "Adapting audio, video and other multimedia content for different languages and regional audiences",
  },
  {
    title: "Subtitling & Captioning",
    body: "Creating, translating and synchronizing subtitles and captions for videos, films, advertisements and educational content",
  },
  {
    title: "Voice-Over & Dubbing",
    body: "Providing multilingual voice recordings and dubbing for videos, advertisements, films, e-learning and other digital media",
  },
  {
    title: "Linguistic Quality Assurance (LQA)",
    body: "Reviewing translated and localized content for linguistic accuracy, grammar, terminology, consistency and cultural relevance",
  },
  {
    title: "Proofreading & Copy Editing",
    body: "Reviewing and refining written content to improve grammar, spelling, readability, clarity and language consistency",
  },
  {
    title: "Regional Language & Dialect Localization",
    body: "Adapting content to regional languages, dialects, local expressions and cultural preferences for better audience understanding",
  },
];

/* ------------------------------------------------------------------ EdTech */

/** Numbers for the floating cards on the EdTech page. */
export const edtechStats = [
  { value: "60K+", title: "Textbook Solutions", sub: "Solutions developed" },
  { value: "2.5M+", title: "Video Solutions", sub: "Solutions delivered" },
  { value: "10M+", title: "Questions Answered", sub: "Academic questions solved" },
  { value: "300K+", title: "Live Tutoring Sessions", sub: "Sessions conducted" },
  { value: "40+", title: "Languages Covered", sub: "Indian & international languages" },
  { value: "42+", title: "Subjects Covered", sub: "Across academic disciplines" },
];

/** Focus areas used to visually highlight academic content, digital learning and assessments. */
export type EdtechFocus = "Academic content" | "Digital learning" | "Assessments";
export const edtechFocus: EdtechFocus[] = ["Academic content", "Digital learning", "Assessments"];

export const edtechServices: { title: string; body: string; focus: EdtechFocus; image: MediaKey }[] = [
  {
    title: "Textbook Solutions",
    body: "Developing accurate, structured and easy-to-understand solutions for textbook exercises, academic questions and subject-specific problems across different educational levels",
    focus: "Academic content",
    image: "edtechTextbook",
  },
  {
    title: "Live Doubt Solving",
    body: "Providing real-time academic assistance through qualified subject experts who help students understand concepts, resolve questions and work through problems",
    focus: "Digital learning",
    image: "edtechDoubt",
  },
  {
    title: "Curriculum Development",
    body: "Designing structured curricula, lesson plans and learning frameworks aligned with academic objectives, subject requirements and defined learning outcomes",
    focus: "Academic content",
    image: "edtechCurriculum",
  },
  {
    title: "Video Solutions",
    body: "Developing step-by-step video explanations and subject-based learning content to simplify complex concepts and improve student understanding",
    focus: "Digital learning",
    image: "edtechVideo",
  },
  {
    title: "Learning Material Development",
    body: "Creating structured study materials, notes, worksheets, chapter summaries, presentations and supplementary resources for different learning needs",
    focus: "Academic content",
    image: "edtechMaterials",
  },
  {
    title: "Scoring",
    body: "Rubric-based evaluation of written, spoken, and video responses across multiple subjects, with expert scoring and actionable student feedback",
    focus: "Assessments",
    image: "edtechScoring",
  },
  {
    title: "Question Bank & Assessment Development",
    body: "Creating organized question banks, quizzes, tests and assessments to evaluate subject knowledge, learning progress and academic performance",
    focus: "Assessments",
    image: "edtechQuestions",
  },
  {
    title: "Copy Editing & Proofreading",
    body: "Reviewing educational content for grammar, spelling, clarity, factual consistency, formatting and overall readability",
    focus: "Academic content",
    image: "edtechEditing",
  },
  {
    title: "E-Learning Content Development",
    body: "Developing digital learning content, instructional materials, course modules and structured resources for online education and digital learning platforms",
    focus: "Digital learning",
    image: "edtechElearning",
  },
];

export const edtechAudiences = [
  "EdTech Companies & Learning Platforms",
  "Schools & Educational Institutions",
  "Online Tutoring Platforms",
  "Publishers & Educational Content Providers",
  "Test Preparation & Assessment Platforms",
  "Corporate Learning & Training Providers",
];

export const edtechWhy: { title: string; body: string; image: MediaKey }[] = [
  {
    title: "Qualified Teachers & Subject Matter Experts",
    body: "Our team includes well-qualified teachers, subject matter experts and PhD scholars with expertise across diverse academic disciplines and educational levels",
    image: "whyTeachers",
  },
  {
    title: "From Kindergarten to Research-Level Content",
    body: "We develop educational content across the entire learning spectrum, from kindergarten and school-level education to higher education, postgraduate and research-level requirements",
    image: "whySpectrum",
  },
  {
    title: "Experience with Global clients",
    body: "We bring experience working with leading global unicorns and established companies, supporting large-scale educational content and learning projects",
    image: "whyGlobal",
  },
  {
    title: "Professional Instructional Design Team",
    body: "Our team includes experienced instructional designers, curriculum developers and educational content professionals who create structured and effective learning experiences",
    image: "whyDesign",
  },
  {
    title: "Multi-Level Quality Checks",
    body: "Every content deliverable goes through a structured quality review process to check subject accuracy, language, clarity, consistency and adherence to project requirements before delivery",
    image: "whyQuality",
  },
  {
    title: "Scalable Content Development",
    body: "We handle educational content projects across different subjects, formats, academic levels and volumes while maintaining defined quality standards",
    image: "whyScale",
  },
];

export const edtechSubjects = {
  title: "Subjects We Cover",
  lead: "Academic content development across key school, competitive examination and higher education subjects",
  items: [
    { name: "Mathematics", topics: "Arithmetic, Algebra, Geometry, Calculus, Statistics, Probability", image: "subjectMath" as const },
    { name: "Science", topics: "Physics, Chemistry, Biology, Botany, Zoology, Environmental Science", image: "subjectScience" as const },
    { name: "Literature", topics: "English ,Hindi, Sanskrit, French, German, Spanish", image: "subjectLiterature" as const },
    { name: "Humanities", topics: "History, Geography, Civics, Political Science, Economics, Sociology", image: "subjectHumanities" as const },
    { name: "Commerce & Business Studies", topics: "Accountancy, Business Studies, Financial Accounting, Banking, Business Economics", image: "subjectCommerce" as const },
    { name: "Computer Science", topics: "Programming, Python, Java, C++, Data Structures, Databases, Computer Networks", image: "subjectCs" as const },
    { name: "General & Competitive Exam Subjects", topics: "General Knowledge, Current Affairs, Quantitative Aptitude, Logical Reasoning, Verbal Ability", image: "subjectExams" as const },
    { name: "Primary & Foundational Learning", topics: "Core English, Mathematics, EVS, Phonetics, Reading & Writing, Basic Science", image: "subjectPrimary" as const },
  ],
};
