import type { MediaKey } from "@/content/media";
import type { ShapeName } from "@/components/particles/shapes";

// Service names, groups and descriptions are taken word for word from the client's
// website content PDF (SERVICES tab).

export type ServiceGroup = "AI Data Solutions" | "Language & Localization" | "Domain Specific" | "EdTech & Operations";

export const serviceGroups: { name: ServiceGroup; id: string }[] = [
  { name: "AI Data Solutions", id: "ai-data-solutions" },
  { name: "Language & Localization", id: "language-localization" },
  { name: "Domain Specific", id: "domain-specific" },
  { name: "EdTech & Operations", id: "edtech-operations" },
];

export type Service = {
  slug: string;
  group: ServiceGroup;
  title: string;
  short: string;
  shape: ShapeName;
  image: MediaKey;
};

export const services: Service[] = [
  {
    slug: "data-collection",
    group: "AI Data Solutions",
    title: "Data Collection",
    short: "Speech, image, video, text and multimodal data collection",
    shape: "wave",
    image: "speechField",
  },
  {
    slug: "data-annotation-processing",
    group: "AI Data Solutions",
    title: "Data Annotation & Processing",
    short: "Data labelling, classification, segmentation and quality assurance",
    shape: "lattice",
    image: "annotationHero",
  },
  {
    slug: "ai-training-evaluation",
    group: "AI Data Solutions",
    title: "AI Training & Evaluation",
    short: "LLM training, RLHF, prompt engineering and human evaluation",
    shape: "network",
    image: "trainingBrain",
  },
  {
    slug: "ots-datasets",
    group: "AI Data Solutions",
    title: "OTS Datasets",
    short: "Ready-to-use speech, audio, image, video and multilingual datasets for AI/ML training",
    shape: "clusters",
    image: "largeScale",
  },
  {
    slug: "language-linguistic-services",
    group: "Language & Localization",
    title: "Language & Linguistic Services",
    short: "Translation, transcription, transliteration and linguistic validation",
    shape: "rings",
    image: "conversation",
  },
  {
    slug: "multimedia-localization",
    group: "Language & Localization",
    title: "Multimedia Localization",
    short: "Voice-over, subtitling, dubbing and multimedia adaptation",
    shape: "wave",
    image: "sprintPrepare",
  },
  {
    slug: "healthcare-medical",
    group: "Domain Specific",
    title: "Healthcare & Medical",
    short: "Clinical data, patient interactions and medical conversations",
    shape: "knot",
    image: "projectMedical",
  },
  {
    slug: "bfsi",
    group: "Domain Specific",
    title: "BFSI",
    short: "Banking, financial and insurance customer interactions",
    shape: "lattice",
    image: "projectDelivery",
  },
  {
    slug: "telecommunications",
    group: "Domain Specific",
    title: "Telecommunications",
    short: "Telecom support, customer service and connectivity conversations",
    shape: "network",
    image: "speechField",
  },
  {
    slug: "e-learning-solutions",
    group: "EdTech & Operations",
    title: "E-learning Solutions",
    short: "Digital learning, curriculum development and educational content",
    shape: "helix",
    image: "edtechScene",
  },
  {
    slug: "business-process-outsourcing",
    group: "EdTech & Operations",
    title: "Business Process Outsourcing",
    short: "Project management, operational support and workflow management",
    shape: "orb",
    image: "sprintScope",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function groupOf(service: Service) {
  return serviceGroups.find((g) => g.name === service.group)!;
}
