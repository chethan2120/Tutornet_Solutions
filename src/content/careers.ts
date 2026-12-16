import type { FaqGroup } from "@/content/faq";

export type Role = { code: string; title: string; type: string; body: string };

export const roles: Role[] = [
  { code: "ANNO", title: "Data annotator", type: "Indore or remote", body: "Label, classify and validate text, image, audio and video data carefully and consistently" },
  { code: "3D", title: "LiDAR & 3D data annotator", type: "Remote · Project-based", body: "Annotate 3D point clouds, cuboids, objects and spatial data for AI" },
  { code: "VOICE", title: "Speech contributor", type: "Remote · Project-based", body: "Record speech and conversational audio across languages and project-specific scenarios" },
  { code: "LING", title: "Linguist & translator", type: "Remote · Project-based", body: "Apply language expertise to translation, localization, linguistic review and cultural adaptation" },
  { code: "LLM", title: "LLM AI response evaluator", type: "Remote · Project-based", body: "Evaluate AI-generated responses for accuracy, relevance and instruction following" },
  { code: "TRANS", title: "Transcriber", type: "Remote · Project-based", body: "Convert audio recordings into accurate, structured text with speaker labels and timestamps" },
  { code: "SME", title: "Subject Matter Expert (SME)", type: "Remote · Project-based", body: "Create, review and validate subject-specific educational and domain-focused content" },
  { code: "DESIGN", title: "Instructional designer", type: "Remote · Project-based", body: "Develop structured learning materials and engaging educational experiences aligned with learning objectives" },
  { code: "EDU", title: "Online educator", type: "Remote · Project-based", body: "Deliver interactive online lessons and guide learners through engaging, structured learning experiences" },
  { code: "WRITE", title: "Academic content writer", type: "Remote · Project-based", body: "Create educational articles, blogs, study materials and engaging learning content" },
];

/** Short, question-first answers drawn only from what this page already says. Marked up as FAQPage. */
export const careersFaq: FaqGroup = {
  id: "careers",
  group: "Careers",
  items: [
    {
      q: "What roles is Tutornet Solutions hiring for?",
      a: "Data annotators, LiDAR and 3D data annotators, speech contributors, linguists and translators, LLM AI response evaluators, transcribers, subject matter experts, instructional designers, online educators and academic content writers",
    },
    {
      q: "Can I work remotely?",
      a: "Yes. Most roles are remote and project-based. Data annotator roles are also available at our office in Indore, Madhya Pradesh",
    },
    {
      q: "Is the work full-time?",
      a: "Work is allocated project by project, so you can contribute around study, teaching or another job",
    },
    {
      q: "Which languages do you hire for?",
      a: "We work across 40+ languages and source contributors language by language as projects start, so fluency in an Indian language such as Hindi, Tamil, Bengali or Marathi is what counts",
    },
    {
      q: "How does the hiring process work?",
      a: "Four steps: apply with your languages, skills and availability; we check eligibility and match you to projects; you complete structured onboarding with clear task instructions; then you contribute to live tasks with progress tracking and quality checks",
    },
    {
      q: "How do I apply?",
      a: `Fill in the application form on the Careers page with your role, languages and experience, and add a link to your CV or LinkedIn if you have one. Submitting the form opens WhatsApp with your details filled in, press send there to apply. For questions, message us on WhatsApp`,
    },
  ],
};
