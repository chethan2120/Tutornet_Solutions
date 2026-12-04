import type { MediaKey } from "@/content/media";
import { otsFaq, type FaqGroup } from "@/content/faq";
import type { Block, Chapter } from "@/content/blocks";
import { extraDetails } from "@/content/service-pages";

// Extra sections for individual service pages. Copy is taken word for word from the
// client's website content Google Doc ("SERVICE PAGES"). Sample deliverables are
// illustrative examples only and are labelled as such on the page.

export type Illustration =
  | "egocentric"
  | "ocr"
  | "medical"
  | "multilingual"
  | "labelling"
  | "classification"
  | "segmentation"
  | "validation"
  | "lidar"
  | "imageSeg"
  | "entity"
  | "tracking";

export type CollectTab = { id: string; tab: string; title: string; body: string; items: string[] };
export type Sample = { id: string; tab: string; title: string; caption: string; lines: { k?: string; v: string }[] };
export type ProjectCard = { title: string; body: string; art: Illustration; image?: MediaKey };
export type Capability = { code: string; title: string; body: string; examples: string; art: Illustration; image?: MediaKey };
export type SprintStep = { code: string; title: string; lead: string };

export type LoopStage = {
  id: string;
  step: string;
  title: string;
  full?: string;
  quote: string;
  icon: "train" | "guide" | "refine" | "measure";
  uses: string[];
  examplesLabel: string;
  examples: string[];
  deliverables: string[];
};

export type AiTraining = {
  loop: { title: string; lead: string; stages: LoopStage[] };
  workspace: {
    label: string;
    title: string;
    instructionLabel: string;
    instruction: string;
    responses: { name: string; text: string; review: string; tone: "weak" | "strong" }[];
    note: string;
  };
  config: { label: string; title: string; lead: string; groups: { code: string; name: string; question: string; options: string[] }[] };
  console: { label: string; title: string; items: { code: string; title: string; question: string; focus: string[] }[] };
};

export type OtsDatasets = {
  categories: { title: string; items: { title: string; body: string; tags: string[]; icon: "video" | "audio" }[] };
  egocentric: {
    title: string;
    environments: { name: string; body: string }[];
    capture: string[];
    specs: string[];
    samples: { title: string; groups: { label: string; items: { name: string; icon: "home" | "building" | "wave" }[] }[] };
  };
  audio: { title: string; recordingTypes: string; languages: string; domains: string[] };
  delivery: { title: string; rows: { component: string; format: string }[] };
  tree: { title: string; lines: string[] };
  audioSamples: {
    title: string;
    paired: { title: string; caption: string; languages: string[] };
    specialized: { title: string; caption: string; items: { name: string; body: string }[] };
  };
  licensing: { title: string; items: { title: string; body: string }[] };
  trade: { title: string; items: { title: string; body: string; tags: string; cta: string; icon: "buy" | "sell" }[] };
};

export type ServiceDetail = {
  /** Replaces the default hero copy (service title and short line). */
  hero?: { title: string; accent?: string; lead: string; primary?: { label: string; href: string }; secondary?: { label: string; href: string } };
  /** Hide the shared SPRINT and quality sections. */
  hideProcess?: boolean;
  /** Show case studies even when none is tagged with this service. */
  anyCases?: boolean;
  faq?: FaqGroup;
  aiTraining?: AiTraining;
  ots?: OtsDatasets;
  intro?: { label: string; title: string; lead: string };
  collect?: { title: string; tabs: CollectTab[] };
  capabilities?: { title: string; items: Capability[] };
  projects?: { title: string; items: ProjectCard[] };
  stats?: { title: string; items: { value: string; label: string }[] };
  samples?: { title: string; tabs: Sample[] };
  annotationOutput?: { title: string; records: { object: string; label: string; annotation: string }[] };
  sprint?: { accent?: string; steps: SprintStep[] };
  /** Blocks shown inside the overview section, under the intro. */
  introBlocks?: Block[];
  /** Page sections built from content blocks, rendered after the other detail sections. */
  chapters?: Chapter[];
  /** Show the EdTech industry page's audience, why-us and subject sections after the chapters. */
  edtechExtras?: boolean;
};

const details: Record<string, ServiceDetail> = {
  "data-collection": {
    collect: {
      title: "What We Collect",
      tabs: [
        {
          id: "speech",
          tab: "Speech",
          title: "Speech Data Collection",
          body: "Scripted and natural speech, phone conversations, regional language recordings and audio datasets",
          items: ["Scripted speech", "Natural conversations", "OTS recordings", "Doctor–patient conversations", "Prompt recordings"],
        },
        {
          id: "image",
          tab: "Image",
          title: "Image Data Collection",
          body: "Real-world images covering objects, documents, environments, products and everyday activities",
          items: ["Object & product images", "Document & OCR images", "Indoor & outdoor scenes", "Human activities", "Custom image datasets"],
        },
        {
          id: "video",
          tab: "Video",
          title: "Video Data Collection",
          body: "Task-based and real-world videos capturing actions, activities and human–object interactions",
          items: ["Egocentric videos", "Head-mounted recordings", "Wrist-mounted recordings", "Household activities", "Workplace activities"],
        },
        {
          id: "text",
          tab: "Text",
          title: "Text Data Collection",
          body: "Written, conversational and domain-specific text collected across languages and content formats",
          items: ["Multilingual text", "Code-switched text", "Question–answer data", "Prompts & instructions", "Domain-specific content"],
        },
        {
          id: "multimodal",
          tab: "Multimodal",
          title: "Multimodal Data Collection",
          body: "Connected datasets combining two or more formats, with contextual relationships across data types",
          items: ["Audio–video", "Speech–text", "Image–text", "Video–text", "Document–image–text"],
        },
      ],
    },
    projects: {
      title: "Specialized Project Areas",
      items: [
        { title: "Egocentric Data", body: "First-person POV recordings", art: "egocentric", image: "projectEgocentric" },
        { title: "OCR Data", body: "Documents and text-rich images", art: "ocr", image: "projectOcr" },
        { title: "Medical Conversations", body: "Doctor–patient recordings", art: "medical", image: "projectMedical" },
        { title: "Multilingual Speech Data", body: "Languages, accents and dialects", art: "multilingual", image: "projectMultilingual" },
      ],
    },
    stats: {
      title: "Delivery at Scale",
      items: [
        { value: "1.5 Lakh", label: "Contributors" },
        { value: "1M", label: "Datasets delivered" },
        { value: "500+", label: "Egocentric hours monthly" },
        { value: "4K+", label: "Audio hours monthly" },
      ],
    },
    samples: {
      title: "Sample Outputs",
      tabs: [
        {
          id: "speech",
          tab: "Speech",
          title: "Sample Transcript",
          caption: "Speaker labels, timestamps and transcribed conversation",
          lines: [
            { k: "Speaker 1 | 00:00:04", v: "Good morning. I wanted to enquire about my application." },
            { k: "Speaker 2 | 00:00:09", v: "Certainly. Could you please share your reference?" },
          ],
        },
        {
          id: "image",
          tab: "Image",
          title: "Sample Image Record",
          caption: "File details, scene tags and object labels",
          lines: [
            { k: "File", v: "IMG_0142.jpg · 4032 × 3024" },
            { k: "Scene", v: "Indoor · Kitchen" },
            { k: "Objects", v: "Kettle, mug, countertop" },
            { k: "Capture", v: "Smartphone · natural light" },
          ],
        },
        {
          id: "video",
          tab: "Video",
          title: "Sample Video Log",
          caption: "Clip details with time-stamped activity segments",
          lines: [
            { k: "Clip", v: "VID_0087.mp4 · egocentric · 00:02:30" },
            { k: "00:00 – 00:18", v: "Picks up cup" },
            { k: "00:18 – 00:42", v: "Pours water" },
            { k: "00:42 – 01:05", v: "Places cup on table" },
          ],
        },
        {
          id: "text",
          tab: "Text",
          title: "Sample Prompt Record",
          caption: "Prompt, language tag and response",
          lines: [
            { k: "Prompt", v: "Kal Mumbai mein weather kaisa rahega?" },
            { k: "Language", v: "Hindi–English (code-switched)" },
            { k: "Response", v: "Mumbai mein kal halki baarish ho sakti hai." },
          ],
        },
        {
          id: "multimodal",
          tab: "Multimodal",
          title: "Sample Image–Text Pair",
          caption: "Paired image and caption with alignment check",
          lines: [
            { k: "Image", v: "DOC_0193.jpg" },
            { k: "Caption", v: "A printed electricity bill lying on a wooden table" },
            { k: "Language", v: "English" },
            { k: "Alignment", v: "Verified" },
          ],
        },
      ],
    },
    sprint: {
      steps: [
        { code: "S", title: "SCOPE", lead: "Define data type, target volume, languages and recording requirements" },
        { code: "P", title: "PREPARE", lead: "Set collection guidelines, equipment and project resources" },
        { code: "R", title: "RAMP UP", lead: "Recruit, onboard and train contributors" },
        { code: "I", title: "IMPLEMENT", lead: "Execute speech, image, video, text and multimodal collection" },
        { code: "N", title: "NAVIGATE", lead: "Monitor progress, coverage and collection feedback" },
        { code: "T", title: "TEST & DELIVER", lead: "Validate samples and submit approved datasets in the agreed format" },
      ],
    },
  },

  "data-annotation-processing": {
    intro: {
      label: "Data Annotation & Processing",
      title: "Turning Raw Data into AI-Ready Datasets",
      lead: "Structured data annotation and processing across images, videos, audio and text. We help transform unstructured inputs into labelled, classified and validated datasets for AI and machine learning applications",
    },
    capabilities: {
      title: "Core Annotation Capabilities",
      items: [
        {
          code: "01",
          title: "Data Labelling",
          body: "Assigning meaningful labels to objects, images, text, audio and video content based on defined annotation guidelines",
          examples: "Bounding boxes, object labels, speaker labels and entity tags",
          art: "labelling",
          image: "capLabelling",
        },
        {
          code: "02",
          title: "Data Classification & Categorization",
          body: "Grouping data into predefined classes and categories based on its content, attributes or context",
          examples: "Image categories, sentiment labels, audio classes and content classification",
          art: "classification",
          image: "capClassification",
        },
        {
          code: "03",
          title: "Data Segmentation",
          body: "Dividing data into meaningful units, sections or regions to support detailed analysis and model training",
          examples: "Image segmentation masks, audio segments, video intervals and text segmentation",
          art: "segmentation",
          image: "capSegmentation",
        },
        {
          code: "04",
          title: "Data Validation & Quality Assurance",
          body: "Reviewing annotated datasets for accuracy, consistency, completeness and adherence to project-specific guidelines",
          examples: "Label verification, missing annotation checks, consistency review and error correction",
          art: "validation",
          image: "capValidation",
        },
      ],
    },
    projects: {
      title: "Specialized Annotation Projects",
      items: [
        { title: "LiDAR Annotation", body: "3D point cloud labelling and bounding boxes", art: "lidar", image: "annoLidar" },
        { title: "Image Segmentation", body: "Pixel-level regions and object boundaries", art: "imageSeg", image: "annoSegmentation" },
        { title: "Text & Entity Annotation", body: "Entities and relevant text elements labelled", art: "entity", image: "annoEntity" },
        { title: "Video Object Tracking", body: "Objects tracked across video frames", art: "tracking", image: "annoTracking" },
      ],
    },
    annotationOutput: {
      title: "Annotation Output",
      records: [
        { object: "Car 01", label: "Vehicle", annotation: "Bounding Box" },
        { object: "Person 01", label: "Pedestrian", annotation: "Bounding Box" },
        { object: "Road", label: "Road Surface", annotation: "Segmentation" },
      ],
    },
    sprint: {
      accent: "From Raw Data to Validated Annotations",
      steps: [
        { code: "S", title: "SCOPE", lead: "Define annotation types, data volume, label categories, guidelines and output specifications" },
        { code: "P", title: "PREPARE", lead: "Develop annotation instructions, examples, quality benchmarks and project workflows" },
        { code: "R", title: "RAMP UP", lead: "Select, onboard and train annotators according to project complexity and requirements" },
        { code: "I", title: "IMPLEMENT", lead: "Execute labelling, classification, segmentation and other assigned annotation tasks" },
        { code: "N", title: "NAVIGATE", lead: "Monitor batch progress, resolve guideline queries and incorporate project feedback" },
        { code: "T", title: "TEST & DELIVER", lead: "Conduct annotation reviews, submit validated, structured datasets in agreed formats" },
      ],
    },
  },

  "ai-training-evaluation": {
    intro: {
      label: "AI Training & Evaluation",
      title: "How Does AI Learn to Respond Better?",
      lead: "Behind every intelligent response is a process of training, feedback, refinement and evaluation",
    },
    aiTraining: {
      loop: {
        title: "The Learning Loop",
        lead: "A conceptual view of the four capabilities supported by Tutornet Solutions",
        stages: [
          {
            id: "train",
            step: "TRAIN",
            title: "LLM Training",
            quote: "Quality training data shapes how language models understand the world.",
            icon: "train",
            uses: [
              "Instruction tuning for conversational AI",
              "Domain-specific LLM training datasets",
              "Supervised fine-tuning (SFT) data preparation",
              "Multilingual language model training",
            ],
            examplesLabel: "Project Examples",
            examples: ["Instruction–Response Pairs", "Domain-Specific Text", "Training Datasets", "Annotated Content"],
            deliverables: ["SFT Data", "Instruction Sets", "Annotated Datasets"],
          },
          {
            id: "guide",
            step: "GUIDE",
            title: "Prompt Engineering",
            quote: "Better instructions lead to more meaningful AI outputs.",
            icon: "guide",
            uses: [
              "Instruction design for generative AI applications",
              "Prompt optimization for task-specific outputs",
              "Multi-turn conversational prompt development",
              "Prompt testing across different scenarios",
            ],
            examplesLabel: "Project Examples",
            examples: ["Instruction Prompts", "Role-Based Prompts", "Multi-Turn Prompts", "Prompt–Response Pairs"],
            deliverables: ["Prompt Libraries", "Refined Instructions", "Test Sets"],
          },
          {
            id: "refine",
            step: "REFINE",
            title: "RLHF",
            full: "Reinforcement Learning from Human Feedback",
            quote: "Preference data that understands what users actually value.",
            icon: "refine",
            uses: [
              "Foundation-model preference data",
              "Response ranking for conversational AI",
              "Harmful response and refusal assessment",
              "Conversational tone and helpfulness evaluation",
            ],
            examplesLabel: "Project Examples",
            examples: ["Preference Pairs", "Response Ranking", "Chosen vs Rejected", "Feedback Labels"],
            deliverables: ["Ranked Responses", "Preference Datasets", "Feedback Labels"],
          },
          {
            id: "measure",
            step: "MEASURE",
            title: "Human Evaluation",
            quote: "Because generating an answer and getting it right are two different things.",
            icon: "measure",
            uses: [
              "Factual accuracy and relevance assessment",
              "Instruction-following evaluation",
              "Helpfulness and response quality rating",
              "Bias, safety and content evaluation",
            ],
            examplesLabel: "Evaluation Parameters",
            examples: ["Accuracy", "Relevance", "Helpfulness", "Safety", "Clarity"],
            deliverables: ["Evaluation Scores", "Review Labels", "Quality Reports"],
          },
        ],
      },
      workspace: {
        label: "Sample Workspace",
        title: "The Difference Human Evaluation Can Identify",
        instructionLabel: "Same user instruction",
        instruction: "Explain the importance of cybersecurity in simple terms.",
        responses: [
          {
            name: "Response A",
            text: "Cybersecurity is a technical process involving encryption, network protocols and threat detection systems.",
            review: "Technically relevant, but too complex for the requested audience.",
            tone: "weak",
          },
          {
            name: "Response B",
            text: "Cybersecurity protects your personal information and devices from online threats, much like a lock protects your home.",
            review: "Clearer language and better alignment with the instruction.",
            tone: "strong",
          },
        ],
        note: "Illustrative human evaluation example",
      },
      config: {
        label: "Project Configuration",
        title: "Your Model. Your Requirements.",
        lead: "A closer look at the variables that shape an AI training and evaluation project",
        groups: [
          { code: "01", name: "Model Type", question: "What are you building?", options: ["LLMs", "Conversational AI", "Generative AI", "Domain-Specific Models"] },
          { code: "02", name: "Project Domain", question: "What does your model need to understand?", options: ["Healthcare", "BFSI", "Education", "Technology", "Customer Support"] },
          { code: "03", name: "Language Requirements", question: "Which languages does it need to support?", options: ["English", "Hindi", "Regional Languages", "Code-Switched Content"] },
          { code: "04", name: "Task Complexity", question: "What should the model learn or improve?", options: ["Instruction Following", "Reasoning", "Response Relevance", "Safety", "Factual Accuracy"] },
          { code: "05", name: "Deliverable Format", question: "What does your project require?", options: ["JSON", "CSV", "Structured Datasets", "Evaluation Reports"] },
        ],
      },
      console: {
        label: "Evaluation Console",
        title: "AI Quality Control",
        items: [
          { code: "01", title: "Data Relevance & Rating", question: "Does this data meet the intended task requirements?", focus: ["Relevance Scoring", "Quality Rating", "Data Validation"] },
          { code: "02", title: "Content Moderation", question: "Does this content comply with defined safety guidelines?", focus: ["Content Screening", "Policy Labels", "Risk Classification"] },
          { code: "03", title: "Bias Mitigation", question: "Does this output reflect fair and balanced representation?", focus: ["Bias Identification", "Representation Review", "Fairness Assessment"] },
        ],
      },
    },
  },

  "ots-datasets": {
    hero: {
      title: "Off-the-Shelf (OTS) Datasets",
      accent: "Ready-to-Use Data for AI & Machine Learning",
      lead: "Access speech, audio, image, video and multilingual datasets for AI/ML training, research and development. Explore available datasets, review sample formats and connect with us to buy or sell data",
      primary: { label: "Explore Available Datasets", href: "#ots-categories" },
      secondary: { label: "Buy or Sell Data", href: "#ots-trade" },
    },
    hideProcess: true,
    anyCases: true,
    faq: otsFaq,
    ots: {
      categories: {
        title: "Explore Our Dataset Categories",
        items: [
          {
            title: "Egocentric Video Datasets",
            body: "First-person perspective video data across household and commercial environments, captured using head-mounted and wearable cameras",
            tags: ["Household", "Commercial", "Head-mounted", "Chest-mounted", "Wide-angle", "Fisheye"],
            icon: "video",
          },
          {
            title: "Speech & Audio Datasets",
            body: "Single-speaker and multi-speaker recordings, paired conversations, scripted speech and domain-specific audio data",
            tags: ["Mono", "Stereo", "Dual-channel", "Separated speaker channels"],
            icon: "audio",
          },
        ],
      },
      egocentric: {
        title: "A Closer Look at Egocentric Data",
        environments: [
          { name: "Household", body: "Cooking, cleaning, object handling, daily activities" },
          { name: "Commercial", body: "Retail, warehouse, workplace and operational activities" },
        ],
        capture: [
          "Head-mounted cameras",
          "Chest-mounted / body-worn cameras, where available",
          "Wide-angle/fish eye cameras",
          "RGB and depth-camera footage, where available",
          "With narration / Without narration",
        ],
        specs: ["Resolution", "Frame Rate (FPS)", "Video Codec", "Duration", "Field of View (FOV)", "Camera Configuration", "Timestamp Metadata"],
        samples: {
          title: "Explore more samples",
          groups: [
            { label: "By Environment", items: [{ name: "Household", icon: "home" }, { name: "Commercial", icon: "building" }] },
            { label: "By Narration Language", items: [{ name: "English Narration", icon: "wave" }, { name: "Hindi Narration", icon: "wave" }] },
          ],
        },
      },
      audio: {
        title: "Available Speech & Audio Data",
        recordingTypes:
          "Single-speaker recordings, paired conversations, scripted speech, conversational speech, multi-speaker recordings and domain-specific audio",
        languages: "Available in multiple languages as per request",
        domains: ["Healthcare", "BFSI", "Automobile", "Customer Support", "General Conversations"],
      },
      delivery: {
        title: "How We Deliver Audio Datasets",
        rows: [
          { component: "Audio Files", format: "WAV, MP3, FLAC" },
          { component: "Channel Configuration", format: "Mono, Stereo, Dual-channel" },
          { component: "Speaker Separation", format: "Separate audio tracks for each speaker" },
          { component: "Metadata", format: "CSV, JSON" },
          { component: "Transcription", format: "TXT, CSV, JSON" },
          { component: "Annotation", format: "Speaker labels, timestamps, diarization" },
          { component: "Technical Details", format: "Sample rate, bit depth, bitrate, SNR" },
        ],
      },
      tree: {
        title: "Sample Delivery Structure",
        lines: [
          "Audio_Dataset/",
          "├── Recordings/",
          "│   ├── recording_001.wav",
          "│   └── recording_002.wav",
          "├── Speaker_Channels/",
          "│   ├── speaker_1.wav",
          "│   └── speaker_2.wav",
          "├── Metadata/",
          "│   └── metadata.csv",
          "├── Transcriptions/",
          "│   └── transcripts.csv",
          "└── README.txt",
        ],
      },
      audioSamples: {
        title: "Explore Audio Samples",
        paired: {
          title: "Multilingual Paired Recordings",
          caption: "Two-speaker conversational recordings",
          languages: ["Telugu", "Tamil", "Marathi", "Malayalam", "Kannada", "Gujarati", "Bengali", "Assamese"],
        },
        specialized: {
          title: "Specialized Recordings",
          caption: "Punjabi & Hindi",
          items: [
            { name: "Conference Recording", body: "Multi-speaker group conversation" },
            { name: "Doctor–Patient Recording", body: "Healthcare conversations" },
          ],
        },
      },
      licensing: {
        title: "Licensing & Commercial Availability",
        items: [
          { title: "Usage Rights & Licensing", body: "Dataset usage permissions, permitted applications, redistribution restrictions and licensing terms" },
          { title: "Data Ownership & Consent", body: "Ownership verification, contributor consent and applicable permissions for commercial or research use" },
          { title: "Exclusive & Non-Exclusive Access", body: "Exclusive or non-exclusive licensing options, subject to dataset ownership, availability and agreed terms" },
          { title: "Commercial Terms", body: "Dataset pricing, permitted usage period, territory, access conditions and delivery terms" },
        ],
      },
      trade: {
        title: "Looking to buy or sell OTS datasets? We have got you covered.",
        items: [
          {
            title: "Looking to Buy Data?",
            body: "Find datasets matching your modality, language, domain and technical specifications",
            tags: "Speech · Audio · Image · Video · Multilingual",
            cta: "Enquire to Buy",
            icon: "buy",
          },
          {
            title: "Looking to Sell Data?",
            body: "Have existing datasets? Share your data coverage, ownership details, licensing terms and commercial availability",
            tags: "Dataset Owners · Data Providers · Contributors",
            cta: "Enquire to Sell",
            icon: "sell",
          },
        ],
      },
    },
  },
  ...extraDetails,
};

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return details[slug];
}
