// Homepage copy. Text in this file is taken word for word from the client's
// "Tutornet Solutions website content" PDF (public/Tutornet solutiuon contet.pdf).

/** Indian languages listed in the business profile. Availability is confirmed per project. */
export const languages = [
  "Hindi", "Punjabi", "Urdu", "Gujarati", "Marathi", "Bangla (Bengali)", "Odia", "Assamese", "Tamil",
  "Telugu", "Kannada", "Malayalam", "Kashmiri", "Sindhi", "Sanskrit", "Dogri", "Konkani",
  "Manipuri (Meitei)", "Nepali", "Santali", "Bhojpuri", "Chhattisgarhi", "Haryanvi", "Maithili", "Tulu",
];

export const hero = {
  kicker: "Serving Global Businesses since 2020",
  lines: ["Beyond technology", "Across languages"],
  accent: "Into the future of learning",
  lead: "One-stop solution for all your data requirements, bringing the human intelligence behind technological progress",
  areas: [
    { label: "AI/ML", href: "/industries/ai-ml" },
    { label: "Localization", href: "/industries/localization" },
    { label: "Edtech", href: "/industries/edtech" },
  ],
};

export const overview = {
  label: "Company overview",
  title: "We Bring Human Intelligence",
  accent: "behind technological progress",
  lead:
    "An India-based technology company delivering multilingual data collection, language solutions, and content operations, we combine language expertise, technology, and a strong contributor network to support AI development and global business needs",
};

/** Company overview tabs, shown below the graphic. */
export const pillars = [
  { code: "01", title: "Extensive Contributor Network", body: "A growing network of 150K+ contributors supporting diverse project requirements" },
  { code: "02", title: "Client-Centric Approach", body: "Committed to delivering quality and maintaining 100% client satisfaction" },
  { code: "03", title: "Multilingual Capabilities", body: "Supporting projects across multiple languages and dialects with diverse linguistic expertise" },
];

/** "What brings teams to us": the floating statements. */
export const teamNeeds = [
  "Single partner for conversational data in 16 Indian languages",
  "One partner for collection, recording and QA",
  "Struggling to find speakers for native dialects",
  "Our translations miss local and cultural context",
  "Our AI struggles with code-switching",
  "Our machine transcripts need human correction",
  "Finding qualified participants for medical recordings",
  "Sourcing authentic documents for AI training",
  "Our LiDAR annotations lack consistency",
  "Ready-to-use datasets across multiple domains",
  "Developing curriculum and digital learning content",
  "Finding qualified content evaluators",
  "Looking for a team that understands fast and delivers quality",
];

/** Short lines directly above and below the "What brings teams to us" heading. */
export const teamNeedsIntro = {
  above: "Different projects, familiar challenges",
  below: "Find the need closest to yours and see how we can help",
};

/** Statements that fill the centre column, above and below the heading. */
export const teamNeedsCenter = [
  "We need speech data from real conversations",
  "Our dataset has to scale without losing quality",
  "We need subtitles and dubbing for new markets",
  "Our AI responses need native-speaker review",
];

/** SPRINT animation intro. */
export const sprintIntro = {
  label: "THE SPRINT DELIVERY FRAMEWORK",
  title: "Every project has a pace",
  accent: "We deliver with purpose",
  lead: "From resource mobilization to quality-validated datasets, our SPRINT framework brings people, processes and precision together",
};

/** Checkpoints the runner passes in the SPRINT animation. */
export const sprintCheckpoints = [
  { marker: "START", name: "SCOPE" },
  { marker: "CHECKPOINT 1", name: "PREPARE" },
  { marker: "CHECKPOINT 2", name: "RAMP UP" },
  { marker: "CHECKPOINT 3", name: "Implement" },
  { marker: "CHECKPOINT 4", name: "Navigate" },
  { marker: "FINISH", name: "Test & Deliver" },
];

/** SPRINT detailed delivery process. */
export const sprintProcess = {
  label: "Our delivery process",
  letters: "S P R I N T",
  title: "The SPRINT Framework:",
  accent: "Built for precision, driven by execution",
};

export const sprint = [
  { code: "S", title: "SCOPE", lead: "Client Requirements & Project Analysis", body: "Understanding objectives, deliverables and quality expectations" },
  { code: "P", title: "PREPARE", lead: "Resource Mobilization & Team Alignment", body: "Deploying the right talent and establishing project workflows" },
  { code: "R", title: "RAMP UP", lead: "Training & Workforce Scaling", body: "Training contributors and expanding capacity as project demands grow" },
  { code: "I", title: "IMPLEMENT", lead: "Project Execution", body: "Initiating workflows and driving consistent project operations" },
  { code: "N", title: "NAVIGATE", lead: "Performance Monitoring & Continuous Feedback", body: "Monitoring progress, incorporating client feedback and guiding contributors" },
  { code: "T", title: "TEST & DELIVER", lead: "Quality Assurance & Final Delivery", body: "Validating outputs against quality benchmarks and client specifications" },
];

/** Why do clients prefer us. */
export const whyPrefer = [
  { title: "Linguistic Expertise", body: "Experienced linguists and native-language specialists with regional expertise" },
  { title: "End-to-End Capabilities", body: "Integrated AI data collection, annotation, processing and localization services" },
  { title: "Consent & Data Confidentiality", body: "Informed contributor consent and responsible handling of client and participant data" },
  { title: "Quality-Driven Delivery", body: "Continuous monitoring, feedback and validation against project requirements" },
  { title: "Reliable Project Execution", body: "Structured workflows, professional coordination and commitment to agreed timelines" },
  { title: "Scalable Operations", body: "Flexible workforce deployment to support evolving project volumes and requirements" },
];

/** Three-Level Quality Assurance Process. */
export const qa = {
  label: "Three-Level Quality Assurance Process",
  title: "Three-Tier Quality Assurance",
  lead: "Every batch undergoes three stages of expert review before final delivery",
  line: ["Expert-reviewed", "Batch-validated"],
  lineAccent: "Delivery-ready",
};

/** Checks and meta lines are drawn from each tier's own description above. */
export const qaTiers = [
  {
    code: "01",
    title: "Language Expert Review",
    body: "Language specialists review linguistic accuracy, pronunciation, fluency, contextual relevance and task-specific requirements",
    checks: ["Linguistic accuracy", "Pronunciation", "Fluency", "Contextual relevance", "Task requirements"],
    meta: [
      { k: "Reviewed by", v: "Language specialists" },
      { k: "Next", v: "Senior QA Review" },
    ],
  },
  {
    code: "02",
    title: "Senior QA Review",
    body: "Senior QA professionals review the complete batch for accuracy, consistency, guideline compliance and potential errors",
    checks: ["Accuracy", "Consistency", "Guideline compliance", "Error detection", "Complete batch"],
    meta: [
      { k: "Reviewed by", v: "Senior QA professionals" },
      { k: "Next", v: "Final Quality Audit" },
    ],
  },
  {
    code: "03",
    title: "Final Quality Audit",
    body: "Final deliverables are audited against client specifications, acceptance criteria and agreed quality benchmarks before submission",
    checks: ["Client specifications", "Acceptance criteria", "Quality benchmarks", "Final deliverables"],
    meta: [
      { k: "Audited against", v: "Client specifications" },
      { k: "Next", v: "Submission to client" },
    ],
  },
];
