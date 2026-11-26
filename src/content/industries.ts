import type { MediaKey } from "@/content/media";
import type { ShapeName } from "@/components/particles/shapes";

export type Industry = {
  slug: string;
  code: string;
  title: string;
  short: string;
  tagline: string;
  summary: string;
  shape: ShapeName;
  image: MediaKey;
  challenges: { title: string; body: string }[];
  services: string[];
  stats: { value: string; label: string }[];
  audiences: string[];
};

export const industries: Industry[] = [
  {
    slug: "ai-ml",
    image: "contributors",
    code: "01",
    title: "AI / ML",
    short: "Speech, image and evaluation data for teams building models.",
    tagline: "Strong benchmarks are not the same as a good product.",
    summary:
      "Teams building language, speech and vision models come to us for human data they cannot generate synthetically: recorded speech, labeled images and video, written prompts and human evaluation of model answers, in 25 Indian languages and English.",
    shape: "network",
    challenges: [
      { title: "Weak outside English", body: "A model that is fluent in English can still fumble Hindi, Tamil or Hinglish. Native reviewers find where and why." },
      { title: "Hard-to-source data", body: "Speakers of less-common languages and specific demographics are hard to find. Our contributor network is sourced by language and eligibility." },
      { title: "Unclear quality", body: "Data that was never checked against clear criteria is hard to trust. We agree acceptance criteria first and validate against them." },
    ],
    services: ["speech-audio-data", "image-multimodal-data", "llm-ai-evaluation", "specialized-transcription"],
    stats: [
      { value: "10K+", label: "Contributors" },
      { value: "25", label: "Indian languages" },
      { value: "3", label: "Data types" },
    ],
    audiences: ["Model labs", "Speech & voice teams", "Vision & biometrics", "AI research groups"],
  },
  {
    slug: "edtech",
    image: "textbooks",
    code: "02",
    title: "EdTech",
    short: "Learning content and AI-tutor data made by working educators.",
    tagline: "Years of teaching experience, now shaping AI tutors.",
    summary:
      "We started out writing solutions, lessons and courses for learning platforms. Those same teachers and course designers now create accurate, grade-appropriate data for AI tutors, homework helpers and adaptive tests.",
    shape: "helix",
    challenges: [
      { title: "One wrong step loses trust", body: "Students stop relying on a tutor after a single confident mistake. A subject specialist checks every step." },
      { title: "The wrong level", body: "Material that is too easy or too hard fails the learner. We match syllabus, grade and exam." },
      { title: "One language is not enough", body: "Most Indian learners study best in their own language. We adapt materials into the languages your students use." },
    ],
    services: ["edtech-content", "localization-language", "llm-ai-evaluation", "speech-audio-data"],
    stats: [
      { value: "6 yrs", label: "Experience" },
      { value: "25", label: "Indian languages" },
      { value: "Reviewed", label: "Every item" },
    ],
    audiences: ["Learning platforms", "Publishers", "AI tutoring start-ups", "Universities & coaching"],
  },
  {
    slug: "localization",
    image: "conversation",
    code: "03",
    title: "Localization",
    short: "Products, assistants and courses that sound local in every market.",
    tagline: "People trust products that speak their language.",
    summary:
      "India's next wave of internet users will choose products that talk the way they do. Our linguists translate, transcreate and localize products, chatbots and courses, then validate them, across 25 Indian languages.",
    shape: "rings",
    challenges: [
      { title: "Stiff, literal translation", body: "Word-for-word output reads like a machine wrote it. Linguists rewrite for meaning, tone and idiom." },
      { title: "Languages others skip", body: "Few providers cover Maithili, Santali or Dogri. Our contributor network does." },
      { title: "No language QA", body: "Automatic checks miss changes in meaning. Native-speaker validation and language-specific QA catch them." },
    ],
    services: ["localization-language", "speech-audio-data", "specialized-transcription", "edtech-content"],
    stats: [
      { value: "25", label: "Indian languages" },
      { value: "Native", label: "Linguists" },
      { value: "Per market", label: "Sourcing" },
    ],
    audiences: ["Conversational AI", "Consumer apps", "Public services", "Global platforms"],
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
