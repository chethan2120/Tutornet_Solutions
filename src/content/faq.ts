// FAQ copy, taken word for word from the client's website content Google Doc
// (sections "AI/ML FAQ", "LOCALISATION FAQ" and "EDTECH FAQs").

import type { Industry } from "@/content/industries";

export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: Industry["slug"] | "ots-datasets" | "careers"; group: string; items: FaqItem[] };

export const faqIntro = {
  label: "FAQ",
  title: "Frequently asked",
  accent: "questions",
  lead: "Answers to the questions teams ask us most across AI/ML, Localization and EdTech. Can't find yours? Get in touch and we'll answer it directly",
};

export const faqs: FaqGroup[] = [
  {
    id: "ai-ml",
    group: "AI/ML",
    items: [
      {
        q: "How does Tutornet Solutions ensure diversity and reduce bias in collected data?",
        a: "We follow project-specific data collection guidelines to support diversity across languages, dialects, regions, speakers and real-world scenarios. Defined sampling criteria, contributor selection and quality reviews help identify gaps and improve dataset representation.",
      },
      {
        q: "Can Tutornet Solutions perform data collection for specialized or niche industries?",
        a: "Yes. We support domain-specific data collection across areas such as healthcare, BFSI, telecommunications and education. Projects are planned around specific industry requirements, with relevant contributors, customized instructions and validation criteria.",
      },
      {
        q: "What environments and hardware do you use for audio and video collection?",
        a: "We support audio and video collection across controlled recording setups and real-world environments, depending on project requirements. Recording instructions, device specifications, microphone requirements and environmental conditions are defined before collection to maintain consistency and meet quality standards.",
      },
      {
        q: "How do you handle user privacy and consent during the data collection process?",
        a: "We follow project-specific consent and confidentiality practices, ensuring contributors are informed about the purpose of data collection and its intended use. Our data-handling approach is guided by applicable requirements under India's Digital Personal Data Protection (DPDP) Act, 2023.",
      },
      {
        q: "What types of annotation does Tutornet Solutions provide for Generative AI and LLM workflows?",
        a: "We support text annotation, classification, categorization, relevance rating, response assessment, human evaluation, RLHF-related tasks, content moderation and bias mitigation. Annotation guidelines are aligned with the specific requirements and evaluation objectives of each project.",
      },
      {
        q: "How do you source qualified annotators for complex domains like coding, legal and medical AI?",
        a: "We identify and onboard contributors based on project-specific language, subject knowledge and experience requirements. For specialized projects, relevant subject-matter expertise is considered during team selection, followed by project training and guideline-based evaluation.",
      },
      {
        q: "How do you maintain consistency across large-scale annotation projects with complex guidelines?",
        a: "We follow a structured quality process involving team training, language expert review, senior QA batch checks and a final QA audit. Client feedback and regular team alignment help maintain consistency throughout project execution.",
      },
      {
        q: "Can Tutornet Solutions handle multimodal annotation involving text, audio, images and video?",
        a: "Yes. We support multimodal data collection and annotation involving text, audio, images and video. This includes labelling, classification, segmentation and validation, as well as paired or synchronized datasets based on project specifications.",
      },
    ],
  },
  {
    id: "localization",
    group: "Localization",
    items: [
      {
        q: "How do you ensure translations retain the original meaning, tone and context?",
        a: "We focus on linguistic accuracy, contextual understanding and appropriate terminology to ensure localized content communicates the intended message without losing its original meaning or tone.",
      },
      {
        q: "How do you handle cultural differences across regional markets?",
        a: "We consider regional expressions, cultural references, local preferences and language nuances to ensure content feels natural and relevant to its intended audience.",
      },
      {
        q: "Can you work with different dialects and regional language variations?",
        a: "Yes. We account for regional vocabulary, dialect differences, pronunciation and local expressions based on the target audience and project requirements.",
      },
      {
        q: "How do you maintain quality across multiple languages and deliverables?",
        a: "We follow structured linguistic reviews and quality checks to assess accuracy, consistency, formatting and adherence to project guidelines before final delivery.",
      },
      {
        q: "Can localized content be adapted for different regions within the same language?",
        a: "Yes. Content can be adapted for different regional audiences by accounting for local vocabulary, expressions, cultural context and communication preferences.",
      },
      {
        q: "How do you handle confidential documents and sensitive content during localization?",
        a: "We emphasize informed contributor consent, confidentiality and responsible handling of personal data in accordance with applicable requirements of India's Digital Personal Data Protection (DPDP) Act, 2023.",
      },
    ],
  },
  {
    id: "edtech",
    group: "EdTech",
    items: [
      {
        q: "Can you develop educational content for different academic levels?",
        a: "Yes. We develop educational content across academic levels, from primary and secondary education to undergraduate, postgraduate and research-level requirements, depending on project scope.",
      },
      {
        q: "How do you ensure the accuracy and academic quality of textbook solutions?",
        a: "Our content is developed with the support of qualified teachers and subject matter experts. Solutions undergo review for conceptual accuracy, clarity, step-by-step explanations and alignment with academic requirements.",
      },
      {
        q: "Can you align educational content with specific curricula, syllabi and learning objectives?",
        a: "Yes. We develop content based on client-provided curricula, syllabi, subject requirements and learning objectives to ensure relevance to the intended academic level.",
      },
      {
        q: "How do you source qualified subject matter experts and educators for academic projects?",
        a: "We work with a pool of qualified teachers, subject matter experts and PhD scholars across academic disciplines. Team selection is based on subject expertise, qualifications and project requirements.",
      },
      {
        q: "Can you develop customized question banks with different difficulty levels and assessment formats?",
        a: "Yes. We develop customized question banks, practice questions and assessments based on specified subjects, topics, difficulty levels, question formats and learning objectives.",
      },
      {
        q: "How do you ensure consistency in answer evaluation, scoring and assessment criteria?",
        a: "We follow predefined evaluation guidelines, marking schemes and scoring criteria. Content is reviewed to maintain consistency, accuracy and alignment with the client's assessment requirements.",
      },
      {
        q: "Can you handle large-volume educational content development within tight deadlines?",
        a: "Yes. Our instructional design and educational content teams support high-volume projects through structured planning, resource allocation, workflow coordination and quality checks.",
      },
      {
        q: "Can you support ongoing academic projects with regular content updates and revisions?",
        a: "Yes. We support ongoing projects with content revisions, updates, proofreading and new content development based on changing academic requirements and client feedback.",
      },
    ],
  },
];

/** OTS Datasets service page FAQ ("FAQs" under Service page 4 in the content doc). */
export const otsFaq: FaqGroup = {
  id: "ots-datasets",
  group: "OTS Datasets",
  items: [
    {
      q: "How can I find the right dataset for my AI project?",
      a: "Share your use case, preferred data type, language, domain, and volume requirements with us. Our team can help identify datasets that align with your project's objectives.",
    },
    {
      q: "Can I purchase datasets in bulk for large-scale AI training?",
      a: "Yes. Bulk dataset requirements can be discussed based on available inventory, dataset volume, licensing conditions, and project requirements.",
    },
    {
      q: "Can I request a dataset that is not currently available in your catalogue?",
      a: "Absolutely. If your required dataset is not currently available, share your specifications with us. We can explore suitable sourcing or custom data collection possibilities.",
    },
    {
      q: "How do I evaluate a dataset before making a purchase?",
      a: "You can request relevant sample files and dataset information to assess suitability, recording quality, annotation status, and alignment with your intended application, subject to access permissions.",
    },
    {
      q: "Can datasets be customized according to specific project requirements?",
      a: "Depending on the dataset and its availability, customization options such as language selection, domain requirements, annotation formats, metadata, and other specifications can be discussed.",
    },
    {
      q: "What should I know about dataset ownership and usage rights?",
      a: "Every dataset is subject to its applicable ownership, contributor permissions, licensing terms, and usage restrictions. Relevant rights and conditions are discussed before any transaction.",
    },
    {
      q: "I have datasets to offer. Can Tutornet Solutions help me find potential buyers?",
      a: "Yes. We welcome enquiries from organizations and data providers interested in offering datasets. Each submission is reviewed for quality, ownership, consent, and licensing suitability before being considered.",
    },
    {
      q: "How do I get started with a dataset enquiry?",
      a: "Please reach out to us at contact@tutornetsolution.com with your requirements and let us know whether you are interested in purchasing or offering datasets. Our team will review your enquiry and get back to you with relevant options, availability, and next steps.",
    },
  ],
};

export function getFaqGroup(id: FaqGroup["id"]) {
  return faqs.find((g) => g.id === id);
}

/** schema.org FAQPage data, so search engines can show these answers. */
export function faqLd(groups: FaqGroup[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) =>
      g.items.map((it) => ({
        "@type": "Question",
        name: it.q,
        acceptedAnswer: { "@type": "Answer", text: it.a },
      })),
    ),
  };
}
