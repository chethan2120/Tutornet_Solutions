import type { ServiceDetail } from "@/content/service-details";
import type { Block, Chapter } from "@/content/blocks";
import { getFaqGroup } from "@/content/faq";
import { edtechStats } from "@/content/industries";
import { contactHref } from "@/config/site";

// Service pages from the "LANGUAGE AND LOCALIZATION", "DOMAIN SPECIFIC", "E-LEARNING
// SOLUTIONS" and "BUSINESS PROCESS OUTSOURCING" parts of the client's website content Google
// Doc. Copy is word for word; worked examples that the doc does not supply are labelled as
// illustrative on the page. Sample links point to the client's shared Drive folders.


const drive = {
  transcriptionAudio: "https://drive.google.com/file/d/1z0u-dD7k8zt_XS6sXdjYXOIxvMzxbznn",
  transcriptionMore: "https://drive.google.com/drive/folders/1_yRMTUT91aVSnU0L9KOJF4efItr_FTZX",
  healthcareTamil: "https://drive.google.com/file/d/1U9rGEsjm_DP8TLe81wFiAztLfstegTOm/view",
  healthcareGujarati: "https://drive.google.com/file/d/1FvOhXaw9HqQNKAIBugp7SXetXgYVndjX/view",
  textbook: "https://drive.google.com/drive/folders/1zz6zOrz67AKaGuJ1CekLvIbFqfT8gKJo",
  video: "https://drive.google.com/drive/folders/1Q0sz1ENN2AuhjTKSF4JZcFPTDhSuGI7z",
  questionPaper: "https://drive.google.com/drive/folders/1aW1EP9sPbF3bkVEtzpTwwibqC8EXFvzR",
  assessment: "https://drive.google.com/drive/folders/1mOWRbKKqD4cXcw5PTkpiYXgMtryG-ZO4",
};

/* ------------------------------------------------------------ Language & Linguistic */

const languageChapters: Chapter[] = [
  {
    id: "language-system",
    nav: "Capabilities",
    label: "The Language Intelligence System",
    title: "From preserving meaning to adapting language for people, platforms and markets",
    lead: "Explore seven specialized capabilities that support the complete linguistic journey from language conversion and transcription to cultural adaptation and quality validation",
    blocks: [
      {
        kind: "equation",
        name: "The Tutornet Linguistic Equation",
        note: "Three dimensions of language transformation, multiplied by three layers of linguistic expertise, powered by code-switching",
        terms: [
          {
            base: "T",
            power: "3",
            title: "Transformation",
            links: [
              { label: "Translation", href: "#translation" },
              { label: "Transliteration", href: "#transliteration" },
              { label: "Transcription", href: "#transcription" },
            ],
          },
          {
            op: "×",
            base: "L",
            power: "3",
            title: "Linguistic Excellence",
            links: [
              { label: "Localization", href: "#localization" },
              { label: "Linguistic Validation", href: "#validation" },
              { label: "Linguistic Quality Assurance", href: "#lqa" },
            ],
          },
          { op: "+", base: "C", title: "Code-Switching", links: [{ label: "Code-Switching Transcription & Annotation", href: "#code-switching" }] },
        ],
      },
    ],
  },
  {
    id: "translation",
    nav: "Translation",
    label: "01 / Linguistic Capability",
    title: "Translation",
    accent: "Beyond Words. True to Meaning.",
    lead: "Translating meaning, intent and expression across languages without losing what makes the original message meaningful",
    blocks: [
      { kind: "greetings" },
      {
        kind: "flow",
        title: "The Anatomy of Meaning",
        steps: [
          { title: "Meaning", sub: "What the message says" },
          { title: "Intent", sub: "What the message intends" },
          { title: "Tone", sub: "How the message feels" },
          { title: "Context", sub: "Where and how it is used" },
        ],
      },
      {
        kind: "cards",
        title: "Specialized Translation for Every Industry",
        scroll: true,
        items: [
          { title: "Healthcare & Medical", image: "industryHealthcare" },
          { title: "Legal & Law", image: "industryLegal" },
          { title: "Banking & Finance", image: "industryBanking" },
          { title: "IT & Technology", image: "industryTechnology" },
          { title: "Education", image: "industryEducation" },
          { title: "Retail & E-Commerce", image: "industryRetail" },
        ],
      },
      {
        kind: "checks",
        title: "Translation Quality",
        lead: "What Goes Into a Quality Translation?",
        kicker: "Quality Checkpoint",
        items: [
          { title: "Meaning & Accuracy", body: "Original information and intended meaning" },
          { title: "Terminology", body: "Correct and consistent technical terms" },
          { title: "Tone & Expression", body: "Appropriate voice and style" },
          { title: "Grammar & Fluency", body: "Natural target-language structure" },
          { title: "Completeness", body: "No missing or unintended additions" },
        ],
      },
      {
        kind: "pairs",
        title: "One Message. Different Contexts.",
        lead: "See how meaning travels across languages and industries",
        items: [
          {
            tag: "01 / Healthcare",
            meta: "EN → HI",
            rows: [
              { k: "Source", v: "Take your medication as prescribed." },
              { k: "Translation", v: "दवा का सेवन डॉक्टर द्वारा बताए गए निर्देशों के अनुसार करें।", lang: "hi" },
            ],
          },
          {
            tag: "02 / BFSI",
            meta: "EN → HI",
            rows: [
              { k: "Source", v: "Your payment has been successfully processed." },
              { k: "Translation", v: "आपका भुगतान सफलतापूर्वक पूरा हो गया है।", lang: "hi" },
            ],
          },
          {
            tag: "03 / Technology",
            meta: "EN → HI",
            rows: [
              { k: "Source", v: "Enable location access to continue." },
              { k: "Translation", v: "आगे बढ़ने के लिए लोकेशन एक्सेस सक्षम करें।", lang: "hi" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "transliteration",
    nav: "Transliteration",
    label: "02 / Linguistic Capability",
    title: "Transliteration",
    accent: "Same Words. Different Scripts.",
    lead: "We convert written content from one script to another while preserving the original language, pronunciation and intended meaning. Our transliteration process ensures accurate, consistent and readable text across different writing systems",
    blocks: [
      { kind: "chips", big: true, items: ["Script Conversion", "Pronunciation Accuracy", "Linguistic Consistency"] },
      {
        kind: "pairs",
        title: "Translation vs. Transliteration",
        items: [
          {
            tag: "1. Translation",
            body: "Converts content from one language into another while preserving its original meaning, context and intent",
            rows: [
              { k: "English", v: "Good Morning" },
              { k: "Hindi", v: "सुप्रभात", lang: "hi" },
            ],
          },
          {
            tag: "2. Transliteration",
            body: "Converts text from one writing system to another while retaining the original language and representing its pronunciation",
            rows: [
              { k: "Devanagari", v: "नमस्ते", lang: "hi" },
              { k: "Roman", v: "Namaste" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "transcription",
    nav: "Transcription",
    label: "03 / Linguistic Capability",
    title: "Transcription",
    accent: "Speech, Captured in Every Layer.",
    lead: "More than words on a page. We capture the details, patterns and expressions that make every conversation meaningful",
    blocks: [
      {
        kind: "transcript",
        title: "Speech, captured beyond words.",
        lead: "A sample of audio transcription enriched with linguistic, vocal and audio-level annotations",
        label: "Richly Annotated Transcription",
        audio: {
          embed: `${drive.transcriptionAudio}/preview`,
          href: `${drive.transcriptionAudio}/view`,
          meta: [
            { k: "File", v: "audio_5e8acf97.mp3" },
            { k: "Duration", v: "00:26" },
            { k: "Format", v: "MP3" },
          ],
        },
        lines: [
          {
            speaker: "SPEAKER_01",
            text: "हाँ  उनको मिलता है l अभी वा बाकी देखो aaaa swimming में देख लीजिए l Swimming में हमारे महाराष्ट्र के अंदर देखेंगे तो SOUND:BREATH वीर धवल खड़े",
          },
          { speaker: "SPEAKER_02", text: "hmm" },
          {
            speaker: "SPEAKER_01",
            text: "Shooting में देखेंगे तो राही सरनोबत PAUSE:SHORT और बहुत सारे sportsman अलग अलग है क्योंकि उनका एक ही federation से SOUND:BREATH उस चीज़ की वजह से उनको job मिला PAUSE:MEDIUM और बाकी अभी bodybuilder aa ऐसे बताते घूमते हैं कि नहीं मुझे job मिल रहा था लेकिन, मैंने job लिया नहीं UNINTELLIGIBLE:CUTOFF",
          },
        ],
        metadata: [
          { k: "Speaker Tags", v: "Applied" },
          { k: "Multiple Speakers", v: "Yes" },
          { k: "Disfluencies", v: "Prolongation, Filler" },
          { k: "Emotions", v: "Angry" },
          { k: "Trimmed Words", v: "Yes" },
          { k: "Noise Presence", v: "No" },
        ],
        tags: ["SOUND:BREATH", "PAUSE:SHORT", "PAUSE:MEDIUM", "UNINTELLIGIBLE:CUTOFF"],
        structure: ["Audio Recording", "Normalized Transcript", "Linguistic Annotations", "Structured Metadata"],
        note: "Annotations and output fields are configured according to project-specific guidelines",
        more: drive.transcriptionMore,
      },
      {
        kind: "cards",
        title: "Beyond Basic Transcription",
        lead: "The finer details we capture in every transcript",
        cols: 4,
        live: true,
        items: [
          { title: "Verbatim Transcription", emoji: "🎙️", example: "I, um, I think we should go there." },
          { title: "Emotion Tagging", emoji: "🎭", example: "[ANGRY] 😠 | [HAPPY] 😄 | [SAD] 😢" },
          { title: "Disfluency Preservation", emoji: "💬", example: "I was, uh, I was trying to explain..." },
          { title: "Number Formatting", emoji: "🔢", example: "twenty-five thousand → 25,000" },
          { title: "Speaker Tagging", emoji: "👥", example: "Speaker 01: Hello. | Speaker 02: Hi." },
          { title: "Code-Switching", emoji: "🔀", example: "आज meeting कितने बजे है?" },
          { title: "Audio Segmentation", emoji: "✂️", example: "Segment 01: 00:00–00:05 | Segment 02: 00:05–00:10" },
          { title: "Timestamping", emoji: "⏱️", example: "[00:00:03.250] Hello, how are you?" },
        ],
      },
    ],
  },
  {
    id: "localization",
    nav: "Localization",
    label: "04 / Linguistic Capability",
    title: "Localization",
    accent: "Beyond Language. Into Local Relevance.",
    lead: "We help businesses communicate with audiences across regions through language that feels familiar, culturally appropriate and contextually relevant",
    blocks: [
      {
        kind: "cards",
        title: "What We Adapt",
        live: true,
        items: [
          { title: "Language & Expressions", body: "Local vocabulary, idioms and natural phrasing" },
          { title: "Cultural Context", body: "Customs, references and audience expectations" },
          { title: "Digital Interfaces", body: "Websites, applications and UI content" },
          { title: "Product Content", body: "Product descriptions, catalogues and listings" },
          { title: "Marketing Content", body: "Campaigns, promotional messages and brand communication" },
          { title: "Regional Adaptation", body: "Region-specific terminology and local preferences" },
        ],
      },
      {
        kind: "flow",
        title: "From Source to Local Experience",
        steps: [{ title: "Source Content" }, { title: "Linguistic Adaptation" }, { title: "Cultural Refinement" }, { title: "Localized Content" }],
      },
    ],
  },
  {
    id: "validation",
    nav: "Validation",
    label: "05 / Linguistic Capability",
    title: "Linguistic Validation",
    lead: "Linguistic Validation ensures that translated or localized content is linguistically accurate, grammatically correct and appropriate for its intended context. It involves reviewing language, meaning, terminology and natural usage to ensure the content communicates exactly what it is meant to",
    blocks: [
      {
        kind: "pairs",
        title: "Validation in Action",
        items: [
          {
            tag: "01. Meaning & Intent",
            rows: [
              { k: "Source", v: "“You may cancel your booking at any time.”" },
              { k: "Validated Hindi", v: "“आप किसी भी समय अपनी बुकिंग रद्द कर सकते हैं।”", tone: "good", lang: "hi" },
            ],
          },
          {
            tag: "02. Grammar & Sentence Structure",
            rows: [
              { k: "Incorrect", v: "“वह बाजार जा रहे है।”", tone: "bad", lang: "hi" },
              { k: "Validated", v: "“वह बाजार जा रहा है।”", tone: "good", lang: "hi" },
            ],
          },
          {
            tag: "03. Context & Natural Usage",
            rows: [
              { k: "Literal", v: "“अपना पासवर्ड रीसेट करें।”", tone: "bad", lang: "hi" },
              { k: "Validated", v: "“अपना password दोबारा set करें।”", tone: "good", lang: "hi" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "lqa",
    nav: "LQA",
    label: "06 / Linguistic Capability",
    title: "Linguistic Quality Assurance",
    lead: "Linguistic Quality Assurance is a systematic review of translated and localized content to ensure it meets defined language and project quality standards",
    blocks: [
      {
        kind: "checks",
        title: "What We Check",
        items: [
          { title: "Grammar & Spelling" },
          { title: "Terminology Consistency" },
          { title: "Punctuation & Formatting" },
          { title: "Tone & Style Consistency" },
          { title: "Fluency & Readability" },
          { title: "Linguistic Accuracy" },
          { title: "Regional & Cultural Appropriateness" },
          { title: "Final Proofreading" },
        ],
      },
      {
        kind: "pairs",
        title: "Content Review",
        lead: "Linguistic QA report",
        items: [
          { tag: "Original Content", meta: "Correction needed", rows: [{ k: "Grammar issue", v: "Your order have been shipped.", tone: "bad" }] },
          { tag: "QA-Approved Content", meta: "Reviewed", rows: [{ k: "Grammar corrected", v: "Your order has been shipped.", tone: "good" }] },
        ],
      },
    ],
  },
  {
    id: "code-switching",
    nav: "Code-switching",
    label: "07 / Linguistic Capability",
    title: "Code-Switching Transcription & Annotation",
    accent: "Every Language. Every Switch. Accurately Captured.",
    lead: "We transcribe and annotate conversations where speakers naturally switch between two or more languages within the same sentence or conversation. Our approach preserves the original language, script, expressions and context without forcing the speech into a single language",
    blocks: [
      {
        kind: "tokens",
        label: "Multilingual Transcript",
        badge: "Annotated",
        speaker: "Speaker 01",
        time: "00:00:04",
        tokens: [
          { t: "आज", lang: "HI" },
          { t: "client", lang: "EN" },
          { t: "के", lang: "HI" },
          { t: "साथ", lang: "HI" },
          { t: "meeting", lang: "EN" },
          { t: "कितने", lang: "HI" },
          { t: "बजे", lang: "HI" },
          { t: "है?", lang: "HI" },
        ],
        legend: { HI: "Hindi · Devanagari", EN: "English · Roman" },
        tag: "Mixed-language",
        // Hindi → client → Hindi → meeting → Hindi: four switches (the doc's mock-up says 03).
        stats: [
          { value: "02", label: "Languages" },
          { value: "04", label: "Switches" },
          { value: "100%", label: "Original script" },
        ],
        note: "Illustrative word-level language annotation",
      },
    ],
  },
];

/* ------------------------------------------------------------ Multimedia Localization */

const multimediaChapters: Chapter[] = [
  {
    id: "mm-workflow",
    nav: "Workflow",
    label: "Multimedia Localization Workflow",
    title: "Multimedia Localization Workflow",
    blocks: [
      {
        kind: "flow",
        vertical: true,
        steps: [
          { title: "Source Media", sub: "Video · Audio · Digital Content" },
          { title: "Content Analysis", sub: "Language · Context · Audience · Requirements" },
          {
            title: "Localization",
            sub: "Select the required media adaptation",
            options: [
              { title: "Subtitling", sub: "Subtitles & Captions" },
              { title: "Dubbing", sub: "Multilingual Voices" },
              { title: "Voice-over", sub: "Voice Recording" },
              { title: "Transcreation", sub: "Creative Adaptation" },
              { title: "Multimedia Adaptation", sub: "Visuals · Graphics · On-screen Text" },
            ],
          },
          { title: "Linguistic & Media QA", sub: "Language Accuracy · Timing · Synchronization · Quality Review" },
          { title: "Final Localized Content", sub: "Ready for the Target Audience" },
        ],
      },
    ],
  },
  {
    id: "mm-capabilities",
    nav: "Capabilities",
    label: "Multimedia Localization",
    title: "Our Multimedia Capabilities",
    blocks: [
      {
        // No block title: the chapter heading above already reads "Our Multimedia Capabilities".
        kind: "reveal",
        items: [
          {
            code: "01",
            title: "Subtitling",
            tagline: "Every Dialogue, Clearly Understood.",
            body: "We localize subtitles and captions to make video content accessible and engaging across languages, while preserving meaning, timing and readability",
            list: ["Subtitle Translation", "Closed Captions", "On-Screen Text Localization"],
            example: "English video → Hindi subtitles",
          },
          {
            code: "02",
            title: "Dubbing",
            tagline: "Your Content. A Different Voice.",
            body: "We adapt spoken dialogue into target languages through multilingual voice replacement, maintaining the original message, tone and conversational flow",
            list: ["Multilingual Voice Replacement", "Dialogue Adaptation", "Audio Synchronization"],
            example: "English brand film → Hindi dubbed version",
          },
          {
            code: "03",
            title: "Voice-over",
            tagline: "Bringing Your Message to Every Audience.",
            body: "We provide multilingual voice recordings for digital content, training materials and promotional media, aligned with the purpose and style of each project",
            list: ["Narration & Storytelling", "E-learning Voice Recording", "Promotional & Corporate Voice-over"],
            example: "English training module → Tamil voice-over",
          },
          {
            code: "04",
            title: "Transcreation",
            tagline: "Preserving the Idea. Recreating the Impact.",
            body: "We creatively adapt brand messaging and campaigns to reflect local expressions, cultural references and audience expectations",
            list: ["Creative Copy Adaptation", "Marketing & Campaign Messaging", "Tagline & Slogan Adaptation"],
            example: "English advertising tagline → Hindi creative adaptation",
          },
          {
            code: "05",
            title: "Multimedia Adaptation",
            tagline: "A Complete Experience, Adapted Locally.",
            body: "We adapt visual, textual and audio elements to make multimedia content relevant and consistent across different languages and markets",
            list: ["Graphics & Visual Localization", "On-Screen Text Adaptation", "Layout & Audio Element Adaptation"],
            example: "English product tutorial → Hindi localized version",
          },
        ],
      },
      {
        kind: "statement",
        title: "Explore Samples",
        lead: "Request subtitling, dubbing, voice-over, transcreation and multimedia adaptation samples for your language pair",
        cta: { label: "Request Samples", href: contactHref },
      },
    ],
  },
];

/* ------------------------------------------------------------ Domain specific */

const domainIntro = {
  label: "Domain Specific Solutions",
  title: "Industry Knowledge. Language Expertise. Data That Delivers.",
  lead: "Every industry has its own terminology, communication patterns and data requirements. Tutornet Solutions supports industry-focused data collection, transcription, annotation and linguistic services designed around the specific needs of different sectors",
};

const otherDomains: Chapter = {
  id: "other-domains",
  nav: "Other domains",
  label: "Explore Other Domains",
  title: "Explore Other Domains",
  lead: "Beyond our core domains, we support a wide range of industries with specialized data collection, language processing, localization and annotation services—aligned with their unique requirements",
  blocks: [
    {
      kind: "cards",
      cols: 4,
      live: true,
      items: [
        {
          code: "04",
          tag: "Automotive",
          title: "Language & Data Solutions for the Automotive Industry",
          body: "Vehicle-related content, customer interactions and technical communication",
          list: ["Vehicle & Product Documentation", "Automotive Customer Support", "Technical Terminology Annotation"],
        },
        {
          code: "05",
          tag: "Gaming",
          title: "Language Experiences That Connect with Every Player",
          body: "Language and content adaptation for games and interactive digital experiences",
          list: ["Game Text Localization", "In-Game Dialogue & Transcription", "Player Feedback Analysis"],
        },
        {
          code: "06",
          tag: "Retail & E-Commerce",
          title: "Understanding Digital Commerce Communication",
          body: "Language and data solutions for online shopping, product content and customer interactions",
          list: ["Product Content Localization", "Customer Support Conversations", "Product & Catalogue Annotation"],
        },
        {
          code: "07",
          tag: "Legal & Compliance",
          title: "Precision in Every Legal Communication",
          body: "Language processing and transcription support for legal and compliance-related content",
          list: ["Legal Document Translation", "Legal Audio Transcription", "Terminology & Document Review"],
        },
        {
          code: "08",
          tag: "Manufacturing & Industrial",
          title: "Processing Technical Language with Precision",
          body: "Data and linguistic support for industrial communication, technical documentation and operational content",
          list: ["Technical Documentation", "Product & Safety Content", "Industrial Speech Data"],
        },
        {
          code: "09",
          tag: "Travel & Hospitality",
          title: "Connecting Customers Across Languages",
          body: "Multilingual language solutions for travel services, hospitality businesses and customer interactions",
          list: ["Booking & Reservation Conversations", "Guest Support Transcription", "Travel Content Localization"],
        },
        {
          code: "10",
          tag: "Media & Entertainment",
          title: "Making Media Content Language-Ready",
          body: "Language and multimedia services for entertainment, digital media and content platforms",
          list: ["Media Transcription", "Subtitle & Caption Localization", "Multimedia Content Adaptation"],
        },
        {
          code: "11",
          tag: "Education & E-Learning",
          title: "Supporting Learning Across Languages",
          body: "Language and content solutions for digital education, learning platforms and educational material",
          list: ["Educational Content Localization", "E-Learning Transcription", "Learning Content Annotation"],
        },
      ],
    },
  ],
};

function domain(opts: {
  code: string;
  name: string;
  tagline: string;
  lead: string;
  services: { title: string; body: string }[];
  applications: string[];
  verticalsTitle: string;
  verticals: string[];
  extra?: Chapter[];
}): ServiceDetail {
  return {
    hero: { title: opts.name, accent: opts.tagline, lead: opts.lead },
    intro: domainIntro,
    anyCases: true,
    chapters: [
      {
        id: "domain-services",
        nav: "Services",
        label: `${opts.code} / ${opts.name}`,
        title: "Our Services",
        blocks: [{ kind: "cards", cols: 2, items: opts.services.map((s, i) => ({ ...s, code: String(i + 1).padStart(2, "0") })) }],
      },
      {
        id: "domain-applications",
        nav: "Applications",
        label: opts.name,
        title: `Project Applications & ${opts.verticalsTitle}`,
        blocks: [
          {
            kind: "lists",
            layout: "spread",
            columns: [
              { title: "Project Applications", items: opts.applications },
              { title: opts.verticalsTitle, items: opts.verticals, chips: true },
            ],
          },
        ],
      },
      ...(opts.extra ?? []),
      otherDomains,
    ],
  };
}

/* ------------------------------------------------------------ E-learning */

const elearningChapters: Chapter[] = [
  {
    id: "textbook-solutions",
    nav: "Services",
    label: "01 / E-learning Solutions",
    title: "Textbook Solutions",
    lead: "We provide structured, subject-specific textbook solutions that simplify complex academic concepts and help learners understand problems through clear explanations and step-by-step answers. Our solutions are developed to maintain subject accuracy, conceptual clarity and alignment with academic requirements",
    blocks: [
      {
        kind: "cards",
        title: "Key Elements",
        cols: 2,
        items: [
          { title: "Step-by-Step Problem Solving", body: "Detailed solutions with logical steps, calculations and explanations for better understanding" },
          { title: "Subject-Specific Solutions", body: "Academic solutions across Mathematics, Physics, Chemistry, Economics, Accounting, Engineering and other subjects" },
          { title: "Structured Answer Development", body: "Well-organized answers with appropriate formatting, formulas, explanations and relevant working" },
          { title: "Accuracy & Quality Review", body: "Review of calculations, subject concepts, answer relevance and consistency before delivery" },
        ],
      },
      {
        kind: "chips",
        title: "Subject-Wise Solutions",
        items: [
          "Mathematics",
          "Physics",
          "Chemistry",
          "Calculus",
          "Algebra",
          "Advanced Mathematics",
          "Economics",
          "Accounting",
          "Computer Science",
          "Psychology",
          "Mechanical Engineering",
          "Basic Physics",
        ],
        cta: { label: "View subject-wise samples", href: drive.textbook },
      },
    ],
  },
  {
    id: "live-doubt-solving",
    nav: false,
    label: "02 / E-learning Solutions",
    title: "Live Doubt Solving",
    lead: "We provide academic doubt-solving support that helps learners understand challenging questions, strengthen concepts and approach problem-solving with greater confidence",
    blocks: [
      {
        kind: "lists",
        columns: [
          { title: "01 Expert Doubt Support", items: ["Question-Based Assistance", "Subject Expert Guidance", "Accurate Explanations"] },
          { title: "02 Concept Clarity", items: ["Simplified Topic Explanations", "Step-by-Step Concept Breakdown", "Practical Examples"] },
          { title: "03 Academic Guidance", items: ["Problem-Solving Strategies", "Follow-up Clarifications", "Learning-Focused Support"] },
        ],
      },
      { kind: "chips", big: true, items: ["Kindergarten to High School", "Qualified Educators", "Learner-Focused Guidance"] },
    ],
  },
  {
    id: "curriculum-development",
    nav: false,
    label: "03 / E-learning Solutions",
    title: "Curriculum Development",
    lead: "We design structured curricula, lesson plans and learning frameworks aligned with academic objectives, subject requirements and defined learning outcomes",
    blocks: [
      { kind: "chips", title: "Board & Curriculum Compatibility", big: true, items: ["CBSE", "ICSE", "IB", "State Boards"] },
      {
        kind: "flow",
        title: "Curriculum Development Framework",
        steps: [
          { title: "Learning Objectives", sub: "Grade-level goals and expected learning outcomes" },
          { title: "Syllabus Structuring", sub: "Subject, unit and chapter-wise planning" },
          { title: "Content Development", sub: "Learning materials, resources and academic content" },
          { title: "Assessment Framework", sub: "Evaluation methods and learning progress benchmarks" },
        ],
      },
      { kind: "chips", items: ["Grade-Wise Design", "Subject Integration", "Outcome Alignment", "Academic Standards"] },
    ],
  },
  {
    id: "video-solutions",
    nav: false,
    label: "04 / E-learning Solutions",
    title: "Video Solutions",
    lead: "We create subject-based educational videos featuring structured, step-by-step explanations that simplify complex concepts and make learning easier to follow",
    blocks: [
      {
        kind: "cards",
        title: "Key Elements",
        cols: 4,
        items: [
          { title: "Pen Tablet Explanations", body: "Visual, step-by-step problem solving" },
          { title: "Subject-Based Learning", body: "Topic-focused academic video content" },
          { title: "Concept Visualization", body: "Making difficult topics easier to understand" },
          { title: "Academic Accuracy", body: "Clear explanations with subject relevance" },
        ],
      },
      {
        kind: "links",
        title: "See Our Work",
        label: "Video solution samples",
        items: ["Physics", "Mathematics", "Chemistry", "Biology"].map((s) => ({ title: s, sub: "Step-by-step video solution", href: drive.video, cta: "Watch sample" })),
      },
    ],
  },
  {
    id: "learning-material",
    nav: false,
    label: "05 / E-learning Solutions",
    title: "Learning Material Development",
    lead: "We create structured, engaging and academically accurate learning materials that transform complex topics into clear, accessible resources. From study notes and worksheets to presentations and chapter summaries, our content is designed around different subjects, grade levels and learning objectives",
    blocks: [
      {
        kind: "cards",
        title: "What We Develop",
        items: [
          { code: "01", title: "Study Notes & Revision Guides", body: "Well-structured notes, topic summaries and revision materials for effective learning" },
          { code: "02", title: "Worksheets & Practice Resources", body: "Subject-based exercises, activities and practice sheets to reinforce understanding" },
          { code: "03", title: "Chapter Summaries", body: "Concise chapter-wise breakdowns highlighting key concepts, important points and essential information" },
          { code: "04", title: "Educational Presentations", body: "Organized, visually engaging slides for academic explanations and classroom learning" },
          { code: "05", title: "Supplementary Learning Resources", body: "Reference materials, learning aids and additional academic resources to support different learning needs" },
        ],
      },
      { kind: "chips", big: true, items: ["Structured Content", "Academic Accuracy", "Visual Clarity", "Learning-Level Adaptation"] },
    ],
  },
  {
    id: "scoring",
    nav: false,
    label: "06 / E-learning Solutions",
    title: "Scoring Services",
    lead: "We provide rubric-based evaluation of written, spoken and video responses across multiple subjects. Our expert evaluators assess performance against defined criteria, ensuring consistent scoring, subject accuracy and actionable feedback that helps learners understand their strengths and areas for improvement",
    blocks: [
      {
        kind: "tree",
        root: "Human Scoring",
        branches: [
          {
            title: "English & Language Assessment",
            items: ["K–12 Writing Assignments", "Academic Papers & Essays", "English Language Proficiency Tests", "IELTS, TOEFL, PTE & Other Test Prep", "Spoken English Assessment"],
          },
          {
            title: "Academic & Constructed Response Evaluation",
            items: ["Short & Long Answer Responses", "Mathematics", "Science", "Subject-Based Assignments", "Performance Tasks", "Other Academic Subjects"],
          },
        ],
        footLabel: "Evaluation Parameters",
        foot: ["Rubric-Based Scoring", "Subject Accuracy", "Response Quality", "Written Feedback"],
      },
    ],
  },
  {
    id: "question-bank",
    nav: false,
    label: "07 / E-learning Solutions",
    title: "Question Bank & Assessment Development",
    lead: "We create subject-specific academic content that helps educational institutions and learning platforms assess knowledge, test understanding and measure student performance",
    blocks: [
      {
        kind: "cards",
        title: "Our Academic Deliverables",
        items: [
          { title: "Question Banks", body: "Organized question collections by subject, topic and difficulty level" },
          { title: "Question Papers", body: "Structured examination papers based on defined syllabi and academic requirements" },
          { title: "Quizzes & Practice Tests", body: "Topic-based quizzes and practice exercises for knowledge assessment" },
          { title: "Academic Assessments", body: "Structured evaluation materials to measure conceptual understanding and learning outcomes" },
          { title: "Answer Keys & Model Answers", body: "Reference answers and supporting evaluation materials" },
        ],
      },
      {
        kind: "links",
        title: "Explore Our Work",
        items: [
          { title: "Question Paper Samples", sub: "Structured examination papers", href: drive.questionPaper, meta: "SAMPLES 01" },
          { title: "Assessment Samples", sub: "Evaluation materials and assessments", href: drive.assessment, meta: "SAMPLES 02" },
        ],
      },
    ],
  },
  {
    id: "copy-editing",
    nav: false,
    label: "08 / E-learning Solutions",
    title: "Copy Editing & Proofreading",
    lead: "We review and refine educational content to improve language accuracy, clarity, consistency and readability. From correcting grammatical errors to improving sentence structure and formatting, we help ensure every piece of content is clear, polished and ready for use",
    blocks: [
      {
        kind: "cards",
        title: "What We Review",
        items: [
          { title: "Grammar & Language", body: "Grammar, spelling, punctuation and sentence construction" },
          { title: "Clarity & Readability", body: "Sentence flow, word choice, clarity and ease of understanding" },
          { title: "Content Consistency", body: "Terminology, subject-specific language and factual consistency" },
          { title: "Formatting & Structure", body: "Headings, paragraphs, numbering, references and document layout" },
          { title: "Final Proofreading", body: "A final review to identify overlooked errors and inconsistencies" },
        ],
      },
      {
        kind: "chips",
        title: "Content We Work On",
        items: ["Academic Articles", "Study Materials", "Textbook Content", "Question Papers", "Educational Presentations", "Learning Resources"],
      },
      {
        kind: "pairs",
        items: [
          {
            tag: "Before & after",
            meta: "Copy edit",
            body: "Example of grammatical correction while preserving the original meaning",
            rows: [
              { k: "Original", v: "The student's was not able to understood the concept because explanation were not clear.", tone: "bad" },
              { k: "Edited", v: "The students were unable to understand the concept because the explanations were unclear.", tone: "good" },
            ],
          },
        ],
        note: "Illustrative example",
      },
    ],
  },
  {
    id: "elearning-content",
    nav: false,
    label: "09 / E-learning Solutions",
    title: "E-Learning Content Development",
    lead: "We develop structured digital learning content that transforms academic and instructional material into engaging online learning experiences. From course modules and lesson content to interactive learning resources, we create content suited to different digital learning formats",
    blocks: [
      {
        kind: "cards",
        title: "What We Develop",
        items: [
          { code: "01", title: "Digital Course Content", body: "Structured course material, lesson content and topic-wise learning modules" },
          { code: "02", title: "Instructional Materials", body: "Learning objectives, lesson plans, instructional guides and teaching resources" },
          { code: "03", title: "Interactive Learning Resources", body: "Quizzes, knowledge checks, practice activities and learner engagement materials" },
          { code: "04", title: "Course Modules & Learning Paths", body: "Organized modules, sequenced lessons and structured learning journeys" },
          { code: "05", title: "Multimedia Learning Content", body: "Presentation-based lessons, video scripts, narration content and supporting digital resources" },
        ],
      },
      {
        kind: "chips",
        title: "Built Around the Learning Experience",
        big: true,
        items: ["Clear Learning Objectives", "Structured Content Flow", "Learner-Friendly Language", "Consistent Course Formatting", "Alignment with Learning Requirements"],
      },
    ],
  },
];

/** Quick links to every E-learning service, shown in the overview. */
const elearningIndex: Block = {
  kind: "index",
  title: "Our E-learning Services",
  links: elearningChapters.map((c) => ({ label: c.title, href: `#${c.id}` })),
};

/* ------------------------------------------------------------ Pages */

export const extraDetails: Record<string, ServiceDetail> = {
  "language-linguistic-services": {
    hero: {
      title: "Language & Linguistic Services",
      accent: "Preserve the Essence. Transform the Experience.",
      lead: "Every language carries a meaning, a culture and an identity. We make sure none of it gets lost",
    },
    hideProcess: true,
    intro: {
      label: "Language Expertise",
      title: "Language Is More Than Words",
      lead: "We preserve linguistic nuances, cultural context and original intent while adapting content to connect naturally with audiences across languages",
    },
    introBlocks: [
      {
        kind: "cards",
        cols: 4,
        items: [
          { title: "Meaning & Intent", body: "Preserving the original message and purpose" },
          { title: "Tone & Expression", body: "Retaining the natural voice and style" },
          { title: "Cultural Context", body: "Understanding cultural references and nuances" },
          { title: "Regional Identity", body: "Respecting dialects and regional expressions" },
        ],
      },
    ],
    chapters: languageChapters,
  },

  "multimedia-localization": {
    hero: {
      title: "Multimedia Localization",
      accent: "Every Story. Every Screen. Every Language.",
      lead: "We adapt video, audio and digital media content for audiences across languages and regions. From subtitles and dubbing to voice-over and multimedia adaptation, we help your content connect naturally with every audience",
    },
    intro: {
      label: "Multimedia Localization",
      title: "Subtitling, Dubbing, Voice-over, Transcreation & Multimedia Adaptation",
      lead: "We adapt video, audio and digital media content for audiences across languages and regions",
    },
    chapters: multimediaChapters,
  },

  "healthcare-medical": domain({
    code: "01",
    name: "Healthcare & Medical",
    tagline: "Understanding Every Medical Conversation.",
    lead: "We support healthcare-focused language and data projects involving clinical discussions, doctor–patient interactions and medical communication. Our services help structure and process specialized content for transcription, annotation and AI training requirements",
    services: [
      { title: "Medical Transcription", body: "Transcription of doctor–patient conversations, clinical discussions and medical audio recordings" },
      { title: "Doctor–Patient Conversation Data", body: "Collection and processing of conversational speech data for healthcare and medical AI applications" },
      { title: "Medical Data Annotation", body: "Labelling, categorization and linguistic annotation of medical conversations and text according to project guidelines" },
      { title: "Clinical Language Processing", body: "Processing and reviewing medical terminology, clinical language and healthcare-related content" },
    ],
    applications: ["Doctor–Patient Conversations", "Medical Audio Transcription", "Clinical Discussions", "Healthcare Speech Datasets"],
    verticalsTitle: "Medical Specialties",
    verticals: [
      "General Medicine",
      "Pediatrics & Child Healthcare",
      "Orthopedics & Bone and Joint Care",
      "Cardiology",
      "Dermatology",
      "Gynecology & Obstetrics",
      "ENT (Ear, Nose & Throat)",
      "Dentistry",
    ],
    extra: [
      {
        id: "domain-samples",
        nav: "Samples",
        label: "Doctor–Patient Conversation Samples",
        title: "Regional Healthcare Speech Data",
        blocks: [
          {
            kind: "links",
            items: [
              { title: "Tamil", meta: "AUDIO SAMPLE 01", sub: "Doctor ↔ Patient · Two-speaker recording", href: drive.healthcareTamil, cta: "Listen" },
              { title: "Gujarati", meta: "AUDIO SAMPLE 02", sub: "Doctor ↔ Patient · Two-speaker recording", href: drive.healthcareGujarati, cta: "Listen" },
            ],
          },
          {
            kind: "flow",
            title: "Data Processing",
            steps: [{ title: "Transcription" }, { title: "Speaker Tags" }, { title: "Segmentation" }, { title: "Annotation" }, { title: "Quality Review" }],
          },
        ],
      },
    ],
  }),

  bfsi: domain({
    code: "02",
    name: "BFSI",
    tagline: "Making Financial Communication Data-Ready.",
    lead: "We support banking, financial services and insurance projects through structured speech and language data solutions. From customer interactions to financial terminology, we help process industry-specific communication for AI training and evaluation requirements",
    services: [
      { title: "Financial Conversation Transcription", body: "Transcription of banking, financial and insurance-related customer conversations" },
      { title: "Customer Interaction Data", body: "Collection and processing of conversational data from financial service interactions" },
      { title: "Financial Data Annotation", body: "Labelling and categorization of financial conversations, customer queries and related text" },
      { title: "Linguistic & Quality Review", body: "Review of terminology, language accuracy and consistency across financial communication datasets" },
    ],
    applications: ["Banking Customer Support", "Insurance Conversations", "Financial Service Enquiries", "Multilingual Customer Interactions"],
    verticalsTitle: "Financial Verticals",
    verticals: [
      "Personal & Business Loans",
      "Home & Vehicle Loans",
      "Banking & Deposits",
      "Credit & Debit Cards",
      "Digital Payments & UPI",
      "Insurance & Claims",
      "Investments & Mutual Funds",
      "Collections & Loan Recovery",
      "KYC & Account Services",
    ],
  }),

  telecommunications: domain({
    code: "03",
    name: "Telecommunications",
    tagline: "Capturing the Language of Connectivity.",
    lead: "We provide speech and language data solutions for telecommunications projects involving customer support, service enquiries and network-related interactions. Our capabilities support the collection, transcription and annotation of conversational data across languages",
    services: [
      { title: "Telecom Conversation Transcription", body: "Transcription of customer support calls, service enquiries and telecom-related conversations" },
      { title: "Speech Data Collection", body: "Collection of scripted and conversational speech for telecom-focused AI and speech technology projects" },
      { title: "Conversation Annotation", body: "Speaker identification, segmentation, language identification and other annotations as required" },
      { title: "Multilingual Language Support", body: "Processing of customer interactions across Indian and international languages, based on project requirements" },
    ],
    applications: ["Telecom Customer Support Calls", "Network & Connectivity Complaints", "Service Activation Enquiries", "Multilingual Speech Datasets"],
    verticalsTitle: "Telecom Verticals",
    verticals: [
      "Mobile & Broadband Services",
      "Network & Connectivity Issues",
      "Recharge & Billing",
      "SIM Activation & Portability",
      "Data Plans & Subscription Services",
      "Customer Support & Complaints",
      "Service Requests & Technical Assistance",
    ],
  }),

  "e-learning-solutions": {
    hideProcess: true,
    intro: {
      label: "E-learning Solutions",
      title: "Educational Content & EdTech Solutions",
      lead: "We support educational institutions, EdTech platforms and learning providers with structured educational content, academic solutions and digital learning resources. From curriculum development to interactive learning materials, we help make education more accessible, engaging and effective",
    },
    introBlocks: [elearningIndex],
    stats: { title: "Our EdTech Work in Numbers", items: edtechStats.map((s) => ({ value: s.value, label: s.title })) },
    chapters: elearningChapters,
    edtechExtras: true,
    faq: getFaqGroup("edtech"),
  },

  "business-process-outsourcing": {
    intro: {
      label: "Business Process Outsourcing",
      title: "What We Handle",
      lead: "Project management, operational support and workflow management",
    },
    introBlocks: [
      {
        kind: "flow",
        vertical: true,
        steps: [
          { title: "Project Understanding & Planning", sub: "Understanding project scope, deliverables, timelines, resource requirements and acceptance criteria" },
          { title: "Team Setup & Preparation", sub: "Sourcing the required workforce, assigning responsibilities and providing project-specific training and guidelines" },
          { title: "Project Execution", sub: "Managing day-to-day operations, coordinating teams and carrying out assigned project activities according to defined requirements" },
          { title: "Quality Assurance", sub: "Conducting quality checks, reviewing completed work, identifying errors and ensuring alignment with client specifications" },
          { title: "Delivery & Reporting", sub: "Preparing final deliverables, completing validation, submitting approved work and sharing project progress reports" },
        ],
      },
    ],
    chapters: [
      {
        id: "bpo-approach",
        nav: "Our approach",
        label: "Business Process Outsourcing",
        title: "What Makes Our Approach Different?",
        blocks: [
          {
            kind: "cards",
            items: [
              { title: "Execution-Focused", body: "We take responsibility for carrying out the assigned work, not just coordinating resources" },
              { title: "Defined Quality Checks", body: "Work is reviewed against project-specific guidelines and acceptance criteria" },
              { title: "Structured Delivery", body: "Clear milestones, timelines and submission processes" },
              { title: "Team Alignment", body: "Trained resources working towards common project objectives" },
              { title: "Client Communication", body: "Regular updates, feedback coordination and delivery alignment" },
            ],
          },
          {
            kind: "statement",
            title: "Outsource the Work. Trust the Delivery.",
            lead: "Whether you need support for a specific project or ongoing operational activities, Tutornet Solutions brings together workforce, execution and quality management to support your business requirements",
            cta: { label: "Let's Discuss Your Project", href: contactHref },
          },
        ],
      },
    ],
  },
};
