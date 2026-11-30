import type { MediaKey } from "@/content/media";
// Placeholder case studies. Replace with real, client-approved work before launch.
export type CaseStudy = {
  slug: string;
  num: string;
  title: string;
  client: string;
  industry: "ai-ml" | "edtech" | "localization";
  service: string;
  image: MediaKey;
  period: string;
  summary: string;
  metrics: { value: string; label: string }[];
  challenge: string;
  approach: { title: string; body: string }[];
  results: string[];
  quote: { text: string; role: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "hindi-rlhf-at-scale",
    image: "evaluation",
    num: "01",
    title: "Hindi LLM evaluation at scale",
    client: "A foundation-model lab",
    industry: "ai-ml",
    service: "ai-training-evaluation",
    period: "Q3 2026",
    summary: "2,000 Hindi ranking tasks covering city, small-town and Hinglish prompts, delivered two days early.",
    metrics: [
      { value: "2,000", label: "Tasks" },
      { value: "96%", label: "Accuracy" },
      { value: "0.83", label: "Agreement" },
      { value: "12 d", label: "Delivery" },
    ],
    challenge:
      "The assistant did well in English tests, but its Hindi sounded stiff and it often misunderstood Hinglish. Labels from the previous provider agreed with each other only about half the time.",
    approach: [
      { title: "Brief", body: "Wrote the ranking rubric with the lab's ML team and tested it on a small trial batch." },
      { title: "Panel", body: "Formed a 30-person panel of Hindi speakers from both large cities and smaller towns." },
      { title: "Check", body: "Every task went through the agreed quality checks, with a calibration session each week." },
    ],
    results: [
      "Reviewer agreement rose from 0.55 to 0.83.",
      "Small-town prompts revealed three times more edge cases for the reward model.",
      "Finished in 12 days against a 14-day deadline.",
    ],
    quote: { text: "For the first time we could train on Hindi labels without checking them again ourselves.", role: "ML Lead" },
  },
  {
    slug: "multilingual-benchmark",
    image: "conversation",
    num: "02",
    title: "Five-language model benchmark",
    client: "A global AI platform",
    industry: "localization",
    service: "language-linguistic-services",
    period: "Q2 2026",
    summary: "One chat model scored side by side in Hindi, Tamil, Bengali, Telugu and Marathi on 22 quality measures.",
    metrics: [
      { value: "5", label: "Languages" },
      { value: "1,200", label: "Tasks" },
      { value: "22", label: "Metrics" },
      { value: "18 d", label: "Delivery" },
    ],
    challenge:
      "Before launch, the platform needed quality scores it could compare across five Indian languages. It had no native evaluators and no common rubric.",
    approach: [
      { title: "Rubric", body: "Built a single rubric with notes for each language on script, formality and idiom." },
      { title: "Parallel panels", body: "Ran five native-speaker panels at the same time, all calibrated on the same examples." },
      { title: "Report", body: "Delivered scores per language, error categories and the 50 worst answers." },
    ],
    results: [
      "Accuracy stayed between 87% and 92% in all five languages.",
      "Flagged Telugu transliteration as the biggest risk before launch.",
      "The benchmark is now rerun with every model release.",
    ],
    quote: { text: "At last we had numbers our regional teams agreed with.", role: "Product Lead" },
  },
  {
    slug: "stem-tutor-evaluation",
    image: "tutoring",
    num: "03",
    title: "STEM tutor evaluation",
    client: "An AI tutoring start-up",
    industry: "edtech",
    service: "ai-training-evaluation",
    period: "Q2 2026",
    summary: "Specialists graded 5,000 maths and physics answers from an AI tutor, step by step, and wrote corrected solutions.",
    metrics: [
      { value: "5,000", label: "Solutions" },
      { value: "41%", label: "Errors caught" },
      { value: "60", label: "Experts" },
      { value: "3 wks", label: "Delivery" },
    ],
    challenge:
      "The tutor usually reached the right final answer, but the working in between often had mistakes that confused JEE and NEET students.",
    approach: [
      { title: "Typology", body: "Defined 12 categories of reasoning error." },
      { title: "Expert grading", body: "Teachers graded each step and rewrote the solution where needed." },
      { title: "Feedback loop", body: "The corrected solutions went into the client's next fine-tuning run." },
    ],
    results: [
      "Errors in the working fell by 38% after one fine-tuning cycle.",
      "Created a 500-question reference set the client now uses for regression testing.",
      "Students reported less confusion the following term.",
    ],
    quote: { text: "They review like teachers, which is exactly what our model needed.", role: "Co-founder & CTO" },
  },
  {
    slug: "voice-assistant-speech-data",
    image: "speechField",
    num: "04",
    title: "Voice assistant speech data",
    client: "A consumer electronics brand",
    industry: "ai-ml",
    service: "data-collection",
    period: "Q1 2026",
    summary: "400 hours of consented speech, balanced by accent, in 12 languages on 40 device types for wake-word and speech-recognition training.",
    metrics: [
      { value: "400 h", label: "Audio" },
      { value: "12", label: "Languages" },
      { value: "3,100", label: "Speakers" },
      { value: "100%", label: "Verified" },
    ],
    challenge:
      "The assistant struggled with accents outside the big cities and in noisy homes, and the brand had no consented data to improve it.",
    approach: [
      { title: "Quotas", body: "Set targets for age, gender, region, device and background noise." },
      { title: "Capture", body: "Speakers recorded in a guided app that checked background noise in real time." },
      { title: "Transcribe", body: "Native transcribers wrote word-for-word transcripts with timestamps." },
    ],
    results: [
      "Word errors on regional accents dropped by 27%.",
      "Missed wake words in noisy rooms fell by half.",
      "Complete consent and metadata records for every file.",
    ],
    quote: { text: "Clean audio, complete paperwork, delivered on schedule.", role: "Head of Voice" },
  },
  {
    slug: "chatbot-localization-banking",
    image: "annotate",
    num: "05",
    title: "Banking chatbot localization",
    client: "A private-sector bank",
    industry: "localization",
    service: "language-linguistic-services",
    period: "Q4 2025",
    summary: "Took a customer-service bot into 8 Indian languages, from researching real questions to final testing.",
    metrics: [
      { value: "8", label: "Languages" },
      { value: "1,800", label: "Intents" },
      { value: "+34%", label: "Resolution" },
      { value: "6 wks", label: "Delivery" },
    ],
    challenge:
      "Machine-translated replies confused customers in smaller cities, who often typed in mixed scripts and used local words for banking products.",
    approach: [
      { title: "Intent research", body: "Gathered how real customers phrase 1,800 banking requests." },
      { title: "Localize", body: "Rewrote prompts and answers with the right tone, formality and local terms." },
      { title: "Test", body: "Kept 15% of real phrases aside to test the finished bot end to end." },
    ],
    results: [
      "Queries solved on first contact rose 34% in regional languages.",
      "Hand-offs to human agents fell by a fifth.",
      "A reusable glossary of 2,400 banking terms in each language.",
    ],
    quote: { text: "Customers no longer switch to English to get help.", role: "Digital Banking Head" },
  },
  {
    slug: "exam-question-bank",
    image: "library",
    num: "06",
    title: "Exam question bank for adaptive learning",
    client: "A national ed-tech platform",
    industry: "edtech",
    service: "e-learning-solutions",
    period: "Q3 2025",
    summary: "12,000 new questions, each tagged by difficulty and fully solved, for an adaptive JEE and NEET practice app.",
    metrics: [
      { value: "12k", label: "Questions" },
      { value: "3", label: "Difficulty tiers" },
      { value: "99.2%", label: "Accuracy" },
      { value: "10 wks", label: "Delivery" },
    ],
    challenge:
      "The practice engine needed a large, well-tagged question bank, and reusing questions from public papers raised copyright and quality concerns.",
    approach: [
      { title: "Blueprint", body: "Mapped each chapter to its concepts, difficulty and exam weighting." },
      { title: "Author", body: "Teachers wrote new questions with complete worked solutions." },
      { title: "Calibrate", body: "Adjusted difficulty tags using early student answers." },
    ],
    results: [
      "Delivered 12,000 new questions with 99.2% audited accuracy.",
      "Students in the first groups reached mastery 18% faster.",
      "Not one recycled or third-party question in the bank.",
    ],
    quote: { text: "Exactly the question bank our engine needed.", role: "VP Content" },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
