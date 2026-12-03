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
export type ProjectCard = { title: string; body: string; art: Illustration };
export type Capability = { code: string; title: string; body: string; examples: string; art: Illustration };
export type SprintStep = { code: string; title: string; lead: string };

export type ServiceDetail = {
  intro?: { label: string; title: string; lead: string };
  collect?: { title: string; tabs: CollectTab[] };
  capabilities?: { title: string; items: Capability[] };
  projects?: { title: string; items: ProjectCard[] };
  stats?: { title: string; items: { value: string; label: string }[] };
  samples?: { title: string; tabs: Sample[] };
  annotationOutput?: { title: string; records: { object: string; label: string; annotation: string }[] };
  sprint?: { accent?: string; steps: SprintStep[] };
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
        { title: "Egocentric Data", body: "First-person POV recordings", art: "egocentric" },
        { title: "OCR Data", body: "Documents and text-rich images", art: "ocr" },
        { title: "Medical Conversations", body: "Doctor–patient recordings", art: "medical" },
        { title: "Multilingual Speech Data", body: "Languages, accents and dialects", art: "multilingual" },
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
        },
        {
          code: "02",
          title: "Data Classification & Categorization",
          body: "Grouping data into predefined classes and categories based on its content, attributes or context",
          examples: "Image categories, sentiment labels, audio classes and content classification",
          art: "classification",
        },
        {
          code: "03",
          title: "Data Segmentation",
          body: "Dividing data into meaningful units, sections or regions to support detailed analysis and model training",
          examples: "Image segmentation masks, audio segments, video intervals and text segmentation",
          art: "segmentation",
        },
        {
          code: "04",
          title: "Data Validation & Quality Assurance",
          body: "Reviewing annotated datasets for accuracy, consistency, completeness and adherence to project-specific guidelines",
          examples: "Label verification, missing annotation checks, consistency review and error correction",
          art: "validation",
        },
      ],
    },
    projects: {
      title: "Specialized Annotation Projects",
      items: [
        { title: "LiDAR Annotation", body: "3D point cloud labelling and bounding boxes", art: "lidar" },
        { title: "Image Segmentation", body: "Pixel-level regions and object boundaries", art: "imageSeg" },
        { title: "Text & Entity Annotation", body: "Entities and relevant text elements labelled", art: "entity" },
        { title: "Video Object Tracking", body: "Objects tracked across video frames", art: "tracking" },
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
};

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return details[slug];
}
