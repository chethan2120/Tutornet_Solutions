import type { MediaKey } from "@/content/media";
import type { ShapeName } from "@/components/particles/shapes";

// Service names, groups and descriptions are taken word for word from the client's
// website content PDF (SERVICES tab).

export type ServiceGroup = "AI Data Solutions" | "Language & Localization" | "Domain Specific Solutions" | "EdTech & Operations";

export const serviceGroups: { name: ServiceGroup; id: string }[] = [
  { name: "AI Data Solutions", id: "ai-data-solutions" },
  { name: "Language & Localization", id: "language-localization" },
  { name: "Domain Specific Solutions", id: "domain-specific" },
  { name: "EdTech & Operations", id: "edtech-operations" },
];

export type Service = {
  slug: string;
  group: ServiceGroup;
  title: string;
  short: string;
  shape: ShapeName;
  image: MediaKey;
  /** Search title (brand is appended) and meta description, written for the queries this page should answer. */
  seo: { title: string; description: string };
};

export const services: Service[] = [
  {
    slug: "data-collection",
    group: "AI Data Solutions",
    title: "Data Collection",
    short: "Speech, image, video, text and multimodal data collection",
    shape: "wave",
    image: "speechField",
    seo: { title: "Speech, Image & Multimodal Data Collection for AI", description: "Speech, image, video, text and multimodal data collection in 40+ languages for AI/ML training and evaluation, with defined guidelines and quality checks" },
  },
  {
    slug: "data-annotation-processing",
    group: "AI Data Solutions",
    title: "Data Annotation & Processing",
    short: "Data labelling, classification, segmentation and quality assurance",
    shape: "lattice",
    image: "annotationHero",
    seo: { title: "Data Annotation & Labelling Services for AI", description: "Image, video, audio, text and 3D point cloud annotation: labelling, classification and segmentation that turn raw inputs into validated AI datasets" },
  },
  {
    slug: "ai-training-evaluation",
    group: "AI Data Solutions",
    title: "AI Training & Evaluation",
    short: "LLM training, RLHF, prompt engineering and human evaluation",
    shape: "network",
    image: "trainingBrain",
    seo: { title: "LLM Training, RLHF & Human Evaluation Services", description: "LLM training, RLHF, prompt engineering and human evaluation by multilingual reviewers, so AI models give accurate, relevant, instruction-following answers" },
  },
  {
    slug: "ots-datasets",
    group: "AI Data Solutions",
    title: "OTS Datasets",
    short: "Ready-to-use speech, audio, image, video and multilingual datasets for AI/ML training",
    shape: "clusters",
    image: "largeScale",
    seo: { title: "Off-the-Shelf AI Datasets: Speech, Image & Video", description: "Ready-to-use speech, audio, image, video, egocentric and multilingual datasets for AI/ML training. Review sample formats, then buy or sell data with us" },
  },
  {
    slug: "language-linguistic-services",
    group: "Language & Localization",
    title: "Language & Linguistic Services",
    short: "Translation, transcription, transliteration and linguistic validation",
    shape: "rings",
    image: "conversation",
    seo: { title: "Translation, Transcription & Linguistic Services", description: "Translation, transliteration, annotated transcription, localization, linguistic validation, LQA and code-switching across 40+ languages, by native speakers" },
  },
  {
    slug: "multimedia-localization",
    group: "Language & Localization",
    title: "Multimedia Localization",
    short: "Voice-over, subtitling, dubbing and multimedia adaptation",
    shape: "wave",
    image: "sprintPrepare",
    seo: { title: "Multimedia Localization: Voice-Over, Subtitling & Dubbing", description: "Voice-over, subtitling, dubbing and multimedia adaptation that make video and audio content feel native to audiences in 40+ languages" },
  },
  {
    slug: "healthcare-medical",
    group: "Domain Specific Solutions",
    title: "Healthcare & Medical",
    short: "Clinical data, patient interactions and medical conversations",
    shape: "knot",
    image: "projectMedical",
    seo: { title: "Healthcare & Medical AI Data and Language Services", description: "Medical data, doctor–patient conversations, transcription, translation and annotation for healthcare AI and language projects across Indian languages" },
  },
  {
    slug: "bfsi",
    group: "Domain Specific Solutions",
    title: "BFSI",
    short: "Banking, financial and insurance customer interactions",
    shape: "lattice",
    image: "projectDelivery",
    seo: { title: "BFSI Data & Language Services for Banking and Insurance", description: "Banking, financial services and insurance conversation data, transcription, translation and annotation for BFSI chatbots, voice bots and support AI" },
  },
  {
    slug: "telecommunications",
    group: "Domain Specific Solutions",
    title: "Telecommunications",
    short: "Telecom support, customer service and connectivity conversations",
    shape: "network",
    image: "speechField",
    seo: { title: "Telecom Conversation Data & Language Services", description: "Telecom support and customer service conversation data, transcription, translation and localization for telecom AI and support teams in Indian languages" },
  },
  {
    slug: "e-learning-solutions",
    group: "EdTech & Operations",
    title: "E-learning Solutions",
    short: "Digital learning, curriculum development and educational content",
    shape: "helix",
    image: "edtechScene",
    seo: { title: "E-learning Content Development & EdTech Services", description: "Digital learning, curriculum development, assessments and educational content for EdTech platforms and institutions, built by subject experts and educators" },
  },
  {
    slug: "business-process-outsourcing",
    group: "EdTech & Operations",
    title: "Business Process Outsourcing",
    short: "Project management, operational support and workflow management",
    shape: "orb",
    image: "sprintScope",
    seo: { title: "Business Process Outsourcing (BPO) Services in India", description: "Project management, operational support and workflow management from Indore, India: workforce, execution and quality management for your projects" },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function groupOf(service: Service) {
  return serviceGroups.find((g) => g.name === service.group)!;
}
