import type { MediaKey } from "@/content/media";
import type { ShapeName } from "@/components/particles/shapes";

export type Service = {
  slug: string;
  code: string;
  group: ServiceGroup;
  title: string;
  short: string;
  tagline: string;
  summary: string;
  shape: ShapeName;
  image: MediaKey;
  features: { title: string; body: string }[];
  formats: string[];
  useCases: string[];
  stats: { value: string; label: string }[];
};

export type ServiceGroup = "AI Data & Evaluation" | "Language & Transcription" | "EdTech";

export const serviceGroups: ServiceGroup[] = ["AI Data & Evaluation", "Language & Transcription", "EdTech"];

export const services: Service[] = [
  {
    slug: "speech-audio-data",
    image: "speechField",
    code: "SPEECH",
    group: "AI Data & Evaluation",
    title: "Speech & Audio Data",
    short: "Conversational and scripted speech, ASR datasets, transcription and audio annotation.",
    tagline: "Voices from every region, recorded to your spec.",
    summary:
      "We source speakers by language and eligibility, then record conversational speech and scripted prompts for speech recognition and voice products. Recordings can be delivered with transcripts and audio annotation, checked against the criteria agreed for your project.",
    shape: "wave",
    features: [
      { title: "Conversational speech", body: "Natural two-way and multi-speaker conversations on the topics and scenarios in your brief." },
      { title: "Scripted prompts", body: "Read speech from your prompt lists, with speaker, device and environment targets agreed up front." },
      { title: "ASR datasets", body: "Audio paired with transcripts and metadata, structured for speech-recognition training and testing." },
      { title: "Transcription & annotation", body: "Transcripts, segments, speaker turns and labels added to recorded or supplied audio." },
    ],
    formats: ["WAV", "FLAC", "Transcripts", "Metadata CSV"],
    useCases: ["Speech recognition", "Voice assistants", "Text-to-speech", "Call analytics"],
    stats: [
      { value: "25", label: "Indian languages" },
      { value: "10K+", label: "Contributors" },
      { value: "Per brief", label: "Speaker targets" },
    ],
  },
  {
    slug: "image-multimodal-data",
    image: "archive",
    code: "MULTI",
    group: "AI Data & Evaluation",
    title: "Image & Multimodal Data",
    short: "Text, image and video data collection, labeling, classification and validation.",
    tagline: "Collected, labeled and validated by people.",
    summary:
      "Contributors collect new text, image and video data to your specification, and trained annotators label, classify and validate it. Every task follows clear instructions, and every batch passes the checks we agree with you before delivery.",
    shape: "lattice",
    features: [
      { title: "Data collection", body: "New text, photo and video data gathered from contributors who match your requirements." },
      { title: "Labeling", body: "Tags, boxes, regions and attributes applied consistently to images, video frames and text." },
      { title: "Classification", body: "Items sorted into your categories, with edge cases flagged rather than guessed." },
      { title: "Validation", body: "Existing datasets reviewed for accuracy, completeness and fit against your guidelines." },
    ],
    formats: ["JSON", "CSV", "COCO", "Your schema"],
    useCases: ["Computer vision", "Multimodal models", "Content classification", "Dataset clean-up"],
    stats: [
      { value: "3", label: "Data types" },
      { value: "10K+", label: "Contributors" },
      { value: "Agreed", label: "Quality checks" },
    ],
  },
  {
    slug: "llm-ai-evaluation",
    image: "evaluation",
    code: "LLM",
    group: "AI Data & Evaluation",
    title: "LLM & AI Evaluation",
    short: "Prompt development, training-data support, response assessment and human evaluation.",
    tagline: "Human judgement for models in every language.",
    summary:
      "Native speakers write prompts, support training-data creation and assess model responses the way real users would. Human evaluation covers Indian languages and English, against the rubric and acceptance criteria you set.",
    shape: "network",
    features: [
      { title: "Prompt development", body: "Original prompts written in the target language, covering the tasks, tones and topics you need." },
      { title: "Training-data support", body: "Example answers and conversations created to your guidelines for fine-tuning." },
      { title: "Response assessment", body: "Model answers rated or compared for accuracy, usefulness, fluency and safety." },
      { title: "Human evaluation", body: "Structured evaluation rounds that show how your model performs language by language." },
    ],
    formats: ["JSONL", "Ratings", "Comparisons", "Prompt sets"],
    useCases: ["Model fine-tuning", "Multilingual evaluation", "Chat assistants", "Benchmark creation"],
    stats: [
      { value: "25", label: "Indian languages" },
      { value: "Native", label: "Evaluators" },
      { value: "Per brief", label: "Rubric & criteria" },
    ],
  },
  {
    slug: "localization-language",
    image: "conversation",
    code: "L10N",
    group: "Language & Transcription",
    title: "Localization & Language",
    short: "Translation, transcreation, localization, linguistic validation and language-specific QA.",
    tagline: "Content that reads as if it was written locally.",
    summary:
      "Linguists translate, transcreate and localize your products, content and AI data for each market, then validate the result and run language-specific QA. Language-wise sourcing means each project is matched to the markets, formats and timelines you need.",
    shape: "rings",
    features: [
      { title: "Translation", body: "Accurate translation into and out of Indian languages, using your glossary and style guide." },
      { title: "Transcreation", body: "Marketing and product copy adapted for meaning, tone and culture, not just words." },
      { title: "Localization", body: "Apps, chatbots, courses and content adapted for each market and script." },
      { title: "Linguistic validation & QA", body: "Native-speaker review and language-specific checks before anything ships." },
    ],
    formats: ["XLIFF", "TMX", "DOCX", "JSON"],
    useCases: ["App & product localization", "Chatbot localization", "Marketing content", "Learning content"],
    stats: [
      { value: "25", label: "Indian languages" },
      { value: "Native", label: "Linguists" },
      { value: "Per market", label: "Sourcing" },
    ],
  },
  {
    slug: "specialized-transcription",
    image: "medical",
    code: "MED",
    group: "Language & Transcription",
    title: "Specialized Transcription",
    short: "Medical and doctor–patient audio transcription, under agreed domain and privacy requirements.",
    tagline: "Sensitive audio, handled with care.",
    summary:
      "We transcribe medical and doctor–patient audio with transcribers suited to the domain and language. Domain rules, privacy requirements and data handling are agreed with you before any audio is shared.",
    shape: "knot",
    features: [
      { title: "Medical transcription", body: "Clinical audio transcribed accurately, including medical terms and abbreviations." },
      { title: "Doctor–patient conversations", body: "Consultations transcribed with speaker turns, in Indian languages and English." },
      { title: "Privacy first", body: "Data handling, access and retention follow the requirements agreed in your project terms." },
      { title: "Domain review", body: "Transcripts checked against the terminology and style rules set for the project." },
    ],
    formats: ["DOCX", "TXT", "JSON", "Timestamped"],
    useCases: ["Clinical documentation", "Healthcare AI", "Medical speech recognition", "Research"],
    stats: [
      { value: "Medical", label: "Domain focus" },
      { value: "Agreed", label: "Privacy terms" },
      { value: "25", label: "Indian languages" },
    ],
  },
  {
    slug: "edtech-content",
    image: "lesson",
    code: "EDU",
    group: "EdTech",
    title: "EdTech Content",
    short: "Educational content development, multilingual learning materials and content review.",
    tagline: "Where Tutornet started.",
    summary:
      "Educators and subject writers develop learning content, adapt it into multiple Indian languages and review existing material for accuracy and clarity. It is the work Tutornet was built on, now also feeding AI tutors and learning tools.",
    shape: "helix",
    features: [
      { title: "Content development", body: "Lessons, explanations, questions and solutions written for your syllabus and level." },
      { title: "Multilingual materials", body: "Learning content adapted into Indian languages so more students can use it." },
      { title: "Content review", body: "Existing material checked for accuracy, clarity and fit with the curriculum." },
      { title: "Data for AI tutors", body: "Accurate, level-appropriate content prepared for tutoring and learning models." },
    ],
    formats: ["DOCX", "PDF", "LaTeX", "SCORM"],
    useCases: ["Learning platforms", "Publishers", "AI tutors", "Schools & coaching"],
    stats: [
      { value: "6 yrs", label: "Experience" },
      { value: "Multilingual", label: "Materials" },
      { value: "Reviewed", label: "Every item" },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
