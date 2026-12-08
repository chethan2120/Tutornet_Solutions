import type { MediaKey } from "@/content/media";
// Copy follows the "Case Studies" section of the client's content Google Doc.
// Client quotes appear only where the doc supplies or explicitly keeps one; every study closes with an outcome statement.
type Metric = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  num: string;
  title: string;
  client: string;
  industry: "ai-ml" | "edtech" | "localization";
  /** Shown instead of the industry's own title in the "At a glance" panel. */
  industryLabel?: string;
  service: string;
  /** Other service pages this study is also relevant to. */
  alsoServices?: string[];
  /** Shown instead of the linked service's own title. */
  serviceLabel?: string;
  image: MediaKey;
  period: string;
  summary: string;
  metrics: Metric[];
  /** "At a glance" numbers, when they differ from the hero metrics. */
  glance?: Metric[];
  /** Extra "At a glance" rows, such as the languages covered. */
  details?: { label: string; value: string }[];
  challenge: string[];
  approach: { title: string; body: string }[];
  results: { title?: string; body: string }[];
  outcome: { text: string; points?: string[] };
  quote?: { text: string; by: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "hindi-rlhf-at-scale",
    image: "caseHindi",
    num: "01",
    title: "Hindi LLM Evaluation At Scale",
    client: "A foundation-model lab",
    industry: "ai-ml",
    service: "ai-training-evaluation",
    period: "Q1 2025",
    summary: "3,000 Hindi ranking tasks covering city, small-town and Hinglish prompts, delivered four days early",
    metrics: [
      { value: "3,000", label: "Tasks" },
      { value: "98.7%", label: "Accuracy" },
      { value: "0.88", label: "Agreement" },
      { value: "10 Days", label: "Delivery" },
    ],
    challenge: [
      "The AI assistant performed well in English evaluations but struggled with natural Hindi expressions, regional language variations and Hinglish prompts. Its responses often sounded unnatural, while inconsistencies in previous evaluation labels made it difficult to establish reliable human feedback for model training",
    ],
    approach: [
      { title: "Evaluation Framework", body: "Developed a structured response-ranking rubric in collaboration with the client's ML team and validated it through an initial trial batch" },
      { title: "Evaluator Panel", body: "Deployed a 40-member Hindi-speaking evaluation panel representing both metropolitan cities and smaller towns" },
      { title: "Quality & Calibration", body: "Implemented quality checks across all 3,000 ranking tasks, supported by weekly calibration sessions to maintain evaluation consistency" },
    ],
    results: [
      { title: "Reviewer Agreement", body: "Improved evaluator agreement from 0.53 to 0.88, creating more consistent human feedback" },
      { title: "Broader Language Coverage", body: "Small-town prompts surfaced three times more edge cases for reward model evaluation" },
      { title: "Early Delivery", body: "Completed all 3,000 ranking tasks in 10 days, four days ahead of the 14-day deadline" },
    ],
    outcome: {
      text: "The project established a more consistent and reliable foundation for Hindi LLM evaluation, enabling the client to strengthen human feedback quality and model training",
    },
  },
  {
    slug: "multilingual-benchmark",
    image: "caseBenchmark",
    num: "02",
    title: "Six-Language Model Benchmark",
    client: "A global AI platform",
    industry: "localization",
    service: "language-linguistic-services",
    alsoServices: ["ai-training-evaluation"],
    period: "Q2 2025",
    summary:
      "Evaluating conversational AI model performance across six Indian languages, Hindi, Bengali, Marathi, Tamil, Telugu and Kannada, using a structured framework of 22 linguistic and response-quality metrics",
    metrics: [
      { value: "6", label: "Languages" },
      { value: "6,000", label: "Tasks" },
      { value: "22", label: "Metrics" },
      { value: "25 Days", label: "Delivery" },
    ],
    challenge: [
      "Before launch, the platform needed quality scores it could compare across six Indian languages, it had no native evaluators and no common rubric",
    ],
    approach: [
      { title: "Unified Evaluation Framework", body: "Established a structured evaluation framework comprising 22 quality metrics to assess response relevance, linguistic accuracy, contextual understanding and language-specific performance" },
      { title: "Six-Language Evaluation Teams", body: "Organized dedicated linguistic evaluation teams for Hindi, Bengali, Marathi, Tamil, Telugu and Kannada, with language-specific evaluation guidelines" },
      { title: "Large-Scale Evaluation & Quality Review", body: "Executed 6,000 evaluation tasks through a structured workflow, incorporating reviewer checks and consolidated language-wise performance assessments" },
    ],
    results: [
      { title: "Language-Specific Weaknesses Identified", body: "Revealed inconsistencies in Telugu transliteration that could affect response quality before the model launch" },
      { title: "Pre-Launch Risk Visibility", body: "Gave the client an opportunity to identify and address language-specific evaluation gaps before deployment" },
      { title: "Repeatable Benchmarking Process", body: "Established a benchmark that the client now reuses with every model release to track multilingual performance and identify regressions" },
    ],
    outcome: {
      text: "The project helped the client move from general multilingual testing to a structured evaluation process, with clearer visibility into language-specific weaknesses and a repeatable approach to validating future model releases",
    },
  },
  {
    slug: "stem-tutor-evaluation",
    image: "caseStem",
    num: "03",
    title: "STEM Tutor Evaluation",
    client: "An AI tutoring start-up",
    industry: "edtech",
    service: "ai-training-evaluation",
    alsoServices: ["e-learning-solutions"],
    period: "Q3 2025",
    summary: "Specialists graded 5,000 maths and physics answers from an AI tutor, step by step, and wrote corrected solutions",
    metrics: [
      { value: "5,000", label: "Solutions" },
      { value: "41%", label: "Errors caught" },
      { value: "60", label: "Experts" },
      { value: "3 Weeks", label: "Delivery" },
    ],
    challenge: [
      "The tutor generally arrived at the correct final answer, but the intermediate steps often contained calculation errors, incomplete explanations and gaps in logical reasoning. These inconsistencies made it difficult for JEE and NEET students to follow the solution process, understand key concepts and confidently apply the same methods to similar problems",
    ],
    approach: [
      { title: "Typology-Based Evaluation", body: "Developed a structured evaluation framework covering different problem types, solution approaches and common reasoning errors across JEE and NEET subjects" },
      { title: "Subject Expert Grading", body: "Engaged qualified subject matter experts to review tutor responses, assess calculation accuracy, validate intermediate steps and evaluate the logical flow of explanations" },
      { title: "Structured Feedback Loop", body: "Documented recurring errors, shared detailed feedback with the relevant teams and used expert review findings to improve solution quality and consistency across subsequent evaluations" },
    ],
    results: [
      { body: "Errors in the working fell by 38% after one fine-tuning cycle" },
      { body: "Created a 500-question reference set the client now uses for regression testing" },
      { body: "Students reported less confusion the following term" },
    ],
    outcome: {
      text: "The evaluation helped identify gaps beyond final-answer accuracy, giving the client clearer insights into step-by-step reasoning quality, subject-level correctness and explanation consistency. This enabled more reliable tutor assessments and targeted improvements in the learning experience for JEE and NEET students",
    },
  },
  {
    slug: "voice-assistant-speech-data",
    image: "caseVoice",
    num: "04",
    title: "Voice Assistant Speech Data",
    client: "Consumer Electronics Company",
    industry: "ai-ml",
    service: "data-collection",
    alsoServices: ["ots-datasets"],
    period: "Q4 2025",
    summary: "Collection of natural, multilingual, two-speaker conversational audio designed to support voice assistant development across diverse Indian languages",
    metrics: [
      { value: "1,400", label: "Audio Hours" },
      { value: "12", label: "Languages" },
      { value: "99.8%", label: "Acceptance Rate" },
      { value: "2 Weeks", label: "Delivery Period" },
    ],
    details: [
      { label: "Languages covered", value: "Hindi, English, Gujarati, Marathi, Tamil, Telugu, Malayalam, Kannada, Assamese, Odia, Bengali & Punjabi" },
    ],
    challenge: [
      "The client faced challenges in sourcing large volumes of natural, high-quality conversational speech across multiple Indian languages. Fragmented language coverage, speaker coordination and inconsistent recording standards made large-scale data collection difficult to manage within tight timelines",
      "They needed a single, reliable partner capable of handling multilingual speaker mobilization, recording and quality assurance under one coordinated workflow with faster turnaround and consistent delivery across all languages",
    ],
    approach: [
      { title: "Centralized Multilingual Execution", body: "Managed speaker recruitment and pair coordination across all 12 languages through a unified workflow" },
      { title: "Structured Pair Recording", body: "Organized two-speaker conversations using defined recording guidelines to ensure natural dialogue and consistent audio submissions" },
      { title: "Dedicated Quality Assurance", body: "Implemented quality checks for audio clarity, conversation completeness, speaker participation and adherence to project requirements" },
      { title: "Coordinated Project Delivery", body: "Managed language-wise progress, recording schedules and quality reviews to maintain delivery timelines across all languages" },
    ],
    results: [
      { title: "Complete Language Coverage", body: "A single coordinated workflow delivered conversational speech data across all 12 required languages" },
      { title: "High Data Acceptance", body: "99.8% of submitted audio met the client's acceptance criteria, reflecting consistent recording quality" },
      // The doc says 1,200 hours here but 1,400 everywhere else in this study; 1,400 used throughout.
      { title: "Faster Project Turnaround", body: "The complete 1,400-hour dataset was delivered within just 2 weeks through coordinated speaker mobilization and quality checks" },
    ],
    outcome: {
      text: "Tutornet Solutions delivered 1,400 hours of natural, two-speaker conversational audio across 12 languages within just two weeks, achieving a 99.8% client acceptance rate. The project provided the client with a consistent, high-quality multilingual speech dataset to strengthen voice assistant development and support more natural user interactions across diverse languages",
    },
    quote: {
      text: "Finding one team that could handle everything across languages wasn't easy. Tutornet stepped in and took care of it all.",
      by: "Community Manager, Consumer Electronics Company",
    },
  },
  {
    slug: "chatbot-localization-banking",
    image: "caseBanking",
    num: "05",
    title: "Banking Chatbot Localization",
    client: "A private-sector bank",
    industry: "localization",
    service: "language-linguistic-services",
    alsoServices: ["bfsi"],
    period: "Q4 2025",
    summary: "Took a customer-service bot into 8 Indian languages, from researching real questions to final testing",
    metrics: [
      { value: "8", label: "Languages" },
      { value: "1,800", label: "Intents" },
      { value: "+34%", label: "Resolution" },
      { value: "6 Weeks", label: "Delivery" },
    ],
    challenge: [
      "The chatbot struggled to understand how customers actually communicated in regional languages. Direct machine translations often missed banking-specific terminology, local expressions and mixed-language queries",
      "The bank needed more than translated responses. It needed a chatbot that could understand customer intent and communicate clearly and naturally across regional languages",
    ],
    approach: [
      { title: "Customer Query Research", body: "Studied real-world banking queries to understand how customers described transactions, account services, cards and other banking needs across languages" },
      { title: "Banking Terminology & Localization", body: "Adapted chatbot intents, prompts and responses using appropriate financial terminology, regional expressions and customer-friendly language" },
      { title: "Multilingual Conversational Testing", body: "Validated localized conversations against customer-style queries, including regional variations and mixed-language expressions, to check intent understanding and response accuracy" },
    ],
    results: [
      { body: "Queries solved on first contact rose 34% in regional languages" },
      { body: "Hand-offs to human agents fell by a fifth" },
      { body: "A reusable glossary of 2,400 banking terms in each language" },
    ],
    outcome: {
      text: "The localized banking chatbot covered 1,800 intents across 8 regional languages, with first-contact query resolution increasing by 34% and hand-offs to human agents declining by 20%. The project also delivered a reusable glossary of 2,400 banking terms per language, giving the client a consistent linguistic foundation for regional customer interactions. The complete localization project was delivered within 6 weeks",
    },
    quote: { text: "Customers no longer switch to English to get help", by: "Digital Banking Head, a private-sector bank" },
  },
  {
    slug: "exam-question-bank",
    image: "caseExam",
    num: "06",
    title: "Exam Question Bank For Adaptive Learning",
    client: "A national ed-tech platform",
    industry: "edtech",
    service: "e-learning-solutions",
    period: "Q3 2025",
    summary: "12,000 new questions, each tagged by difficulty and fully solved, for an adaptive JEE and NEET practice app",
    metrics: [
      { value: "12k", label: "Questions" },
      { value: "3", label: "Difficulty tiers" },
      { value: "99.2%", label: "Accuracy" },
      { value: "10 Weeks", label: "Delivery" },
    ],
    challenge: [
      "The client needed a structured question bank that could support different student learning levels. Organizing questions by subject, topic and difficulty while maintaining accuracy and consistency across assessments was a key challenge",
      "For JEE and NEET practice, difficulty tags carry extra weight. An adaptive app uses them to decide which question a student sees next, so a single wrongly graded question or unclear solution can send a learner in the wrong direction",
      "The scale added to the pressure. 12,000 new questions had to be written, solved step by step, sorted into three difficulty tiers and academically reviewed within 10 weeks, without relying on recycled or third-party content",
    ],
    approach: [
      { title: "Subject-Wise Question Development", body: "Created questions across the required subjects and topics, aligned with the client's academic requirements" },
      { title: "Difficulty-Based Categorization", body: "Organized questions by difficulty level to support assessments suited to different stages of student learning" },
      { title: "Answer & Explanation Development", body: "Prepared answer keys and step-by-step explanations to help learners understand the concepts behind each answer" },
      { title: "Academic Quality Checks", body: "Reviewed questions, answers and explanations for subject accuracy, clarity, relevance and consistency" },
    ],
    results: [
      { body: "Delivered 12,000 new questions with 99.2% audited accuracy" },
      { body: "Students in the first groups reached mastery 18% faster" },
      { body: "Not one recycled or third-party question in the bank" },
    ],
    outcome: {
      text: "The client received a structured, academically reviewed question bank with categorized questions, answer keys and explanations, ready to support adaptive assessment and personalized learning workflows",
    },
  },
  {
    slug: "diverse-image-dataset",
    image: "caseImages",
    num: "07",
    title: "Diverse Image Dataset For AI Training",
    client: "AI Technology Company",
    industry: "ai-ml",
    service: "data-collection",
    serviceLabel: "Image Data Collection",
    period: "Q1 2026",
    summary: "Collected relevant facial image and motion-related data, along with document images for OCR, with a focus on data relevance, participant consent and consistent quality",
    metrics: [
      { value: "150K", label: "Images Collected" },
      { value: "13", label: "Data Categories" },
      { value: "2,500", label: "Contributors" },
      { value: "3 Months", label: "Delivery Period" },
    ],
    details: [{ label: "Data categories", value: "Facial Images, Facial Motion-Related Data, OCR Document Images" }],
    challenge: [
      "The client needed relevant, real-world image data to address gaps in its AI models across facial data processing and document text recognition",
      "For facial data, the requirement involved collecting relevant face images and motion-related samples while ensuring participant consent and responsible data handling",
      "For OCR, the model needed actual document images that could help it handle varied document layouts and extract text from real-world visual inputs",
      "Finding a reliable partner who could manage both requirements, maintain data relevance, follow consent and applicable data protection requirements, and deliver at scale was a key challenge",
    ],
    approach: [
      { title: "Requirement-Based Data Collection", body: "Aligned collection activities with the client's model requirements, defining the required facial data and OCR document categories before initiating collection" },
      { title: "Consent-Led Facial Data Collection", body: "Organized facial image and motion-related data collection with participant consent and appropriate data handling practices, keeping applicable data protection requirements in view" },
      { title: "Real-World OCR Document Collection", body: "Collected document images relevant to OCR model requirements, focusing on genuine document samples and their visual content" },
      { title: "Data Relevance & Quality Validation", body: "Reviewed submitted images against project specifications to check relevance, usability, image quality and completeness before delivery" },
      { title: "Coordinated Large-Scale Delivery", body: "Managed contributor coordination and quality review workflows across both data requirements to deliver 150K images across 13 categories within three months" },
    ],
    results: [
      { title: "Improved Facial Data Representation", body: "The collected facial images and motion-related samples provided broader visual variation, helping address gaps in the model's ability to process diverse facial inputs" },
      { title: "Better Adaptation to Real-World Documents", body: "The OCR dataset introduced varied document images and layouts, supporting better handling of real-world text extraction scenarios" },
      { title: "Greater Coverage Across Visual Categories", body: "Data from 13 categories expanded the range of visual inputs available for model training, addressing limitations caused by narrow or insufficient training data" },
      { title: "More Representative Training Data", body: "The combination of facial and document image datasets provided a more diverse foundation for training and evaluating the client's visual AI models" },
    ],
    outcome: {
      text: "Within three months, Tutornet Solutions delivered 150K images across 13 data categories, supported by a contributor network of 2,500 participants. Including:",
      points: [
        "A diverse visual dataset covering facial images, motion-related data and OCR documents",
        "Broader data coverage for facial AI processing and real-world document text recognition",
        "A consent-led, quality-validated dataset ready for the client's AI training workflows",
      ],
    },
    quote: {
      text: "We were quite particular about consent and data privacy, especially with facial data. Finding a team that could handle both privacy and large-scale collection wasn't easy. Tutornet made it much simpler.",
      by: "Co-founder, AI Technology Company",
    },
  },
  {
    slug: "regional-verbatim-transcription",
    image: "caseTranscript",
    num: "08",
    title: "Regional Languages Verbatim Transcription At Scale",
    client: "Game Development Company",
    industry: "localization",
    service: "language-linguistic-services",
    serviceLabel: "Transcription",
    period: "Q2 2026",
    summary: "Delivered accurate verbatim transcription across rare Indian languages, preserving regional dialects, natural speech patterns and code-switched conversations",
    metrics: [
      { value: "2,000", label: "Audio Hours Transcribed" },
      { value: "14", label: "Languages Covered" },
      { value: "99.1%", label: "Client Approval Rate" },
      { value: "15 Days", label: "Delivery Timeline" },
    ],
    details: [
      { label: "Language coverage", value: "Marwadi, Konkani, Sanskrit, Maithili, Santali, Manipuri, Kashmiri, Dogri, Bodo, Sindhi, Assamese, Bhojpuri, Haryanvi, Chhattisgarhi" },
    ],
    challenge: [
      "The challenge was to find language-proficient contributors who could accurately capture spoken conversations without changing the speaker's original words, while preserving natural code-switching and regional speech patterns",
      "The project also required strict adherence to client-specific transcription guidelines, accurate audio segmentation, consistent formatting and quality checks across all languages within a short delivery timeline",
    ],
    approach: [
      { title: "Language-Specific Candidate Selection", body: "Identified and onboarded candidates with relevant language proficiency and familiarity with regional dialects and variations" },
      { title: "Contributor Training & Guideline Alignment", body: "Prepared the transcription team according to the client's instructions, including verbatim conventions, transcription rules, formatting and project-specific requirements" },
      { title: "Verbatim Transcription", body: "Captured speech exactly as spoken, preserving regional expressions, dialects, repetitions, fillers and natural code-switching without translating or standardizing the content" },
      { title: "Accurate Segmentation & Formatting", body: "Followed the required segmentation structure, ensuring proper audio-to-text alignment and consistency across transcripts" },
      { title: "Linguistic Review & Quality Assurance", body: "Conducted language-specific reviews and multiple quality checks for word-level accuracy, completeness, segmentation and compliance with client guidelines" },
    ],
    results: [
      { title: "Better Representation of Regional Speech", body: "The dataset preserved regional dialects, local expressions and language-specific variations, retaining the natural character of spoken conversations" },
      { title: "Accurate Code-Switched Transcripts", body: "Mixed-language speech was captured as spoken, maintaining the original language switches instead of converting conversations into a single language" },
      { title: "Consistent Segmentation & Transcript Structure", body: "Standardized project-specific segmentation and formatting practices provided a more organized and consistent dataset" },
      { title: "Reliable Multilingual Data Quality", body: "Language-specific contributor selection and quality reviews helped maintain transcription accuracy across all 14 languages, reflected in the 99.1% client approval rate" },
    ],
    outcome: {
      text: "Tutornet Solutions successfully delivered 2,000 audio hours of verbatim transcription across 14 Indian languages within 15 days. The final dataset retained regional dialects, natural speech patterns and code-switched conversations while meeting the client's transcription, segmentation and formatting requirements, achieving a 99.1% approval rate",
    },
  },
  {
    slug: "3d-point-cloud-annotation",
    image: "caseLidar",
    num: "09",
    title: "3D Point Cloud Annotation",
    client: "Automotive Company",
    industry: "ai-ml",
    service: "data-annotation-processing",
    period: "Q2 2024",
    summary: "Scaling LiDAR annotation for automotive AI applications through structured 3D data processing, a trained team of 150 contributors and quality-focused annotation workflows",
    metrics: [
      { value: "20,000", label: "3D Point Cloud Frames" },
      { value: "150", label: "Contributors Onboarded" },
      { value: "4 Weeks", label: "Project Timeline" },
    ],
    challenge: [
      "The challenge involved processing complex 3D environments while maintaining accurate object identification, consistent labelling and adherence to project-specific annotation guidelines. Automotive point cloud data requires careful attention to spatial information and object representation, making annotation consistency particularly important",
    ],
    approach: [
      { title: "Contributor Recruitment & Onboarding", body: "Onboarded 150 contributors to establish the workforce required for large-scale 3D point cloud annotation" },
      { title: "Training & Guideline Alignment", body: "Prepared contributors with project-specific instructions, annotation guidelines, labelling requirements and workflow expectations" },
      { title: "LiDAR Point Cloud Annotation", body: "Processed 3D point cloud frames, following the client's specifications for identifying and labelling objects within automotive environments" },
      { title: "Structured Task Allocation", body: "Distributed annotation tasks across the contributor team with organized workflows, progress monitoring and defined task requirements" },
      { title: "Annotation Review & Quality Assurance", body: "Conducted quality checks to identify labelling inconsistencies, annotation errors and deviations from the client's specifications" },
      { title: "Project Coordination & Delivery", body: "Managed contributor coordination, production progress and quality reviews to complete the annotation project within four weeks" },
    ],
    results: [
      { title: "Structured Representation of 3D Environments", body: "Converted raw LiDAR point cloud inputs into organized, annotated data, making the dataset more suitable for downstream automotive AI workflows" },
      { title: "Consistent Object Identification", body: "Applied project-specific labelling guidelines to maintain consistency when identifying objects across different 3D point cloud frames" },
      { title: "Scalable Annotation Operations", body: "Established a coordinated team of 150 contributors to support high-volume annotation requirements within a defined delivery schedule" },
      { title: "Improved Dataset Consistency", body: "Introduced structured review and validation workflows to identify annotation inconsistencies and maintain alignment with client requirements" },
    ],
    outcome: {
      text: "Successfully completed annotation of 20,000 LiDAR-based 3D point cloud frames with a team of 150 contributors within four weeks. The final dataset was processed according to the client's annotation guidelines and quality requirements, providing structured 3D data to support automotive AI development and training",
    },
  },
  {
    slug: "xray-collection-medical-annotation",
    image: "caseXray",
    num: "10",
    title: "X-Ray Image Collection & Medical Annotation",
    client: "Healthcare Company",
    industry: "ai-ml",
    service: "healthcare-medical",
    alsoServices: ["data-collection", "data-annotation-processing"],
    serviceLabel: "Healthcare and Medical",
    period: "Q1 2026",
    summary:
      "Collected 15,000 unique, freshly sourced X-ray images from 5,000 selected participants, supported by medical subject matter experts and detailed image-level annotations to build a diverse dataset for healthcare AI applications",
    metrics: [
      { value: "15,000", label: "Images Sourced" },
      { value: "5,000", label: "Participants" },
      { value: "100%", label: "Authenticity" },
      { value: "14 Days", label: "Delivery" },
    ],
    glance: [
      { value: "15,000", label: "Images Collected" },
      { value: "5,000", label: "Unique Participants" },
    ],
    details: [{ label: "Image source", value: "Freshly Collected" }],
    challenge: [
      "A well-established healthcare client approached Tutornet Solutions to source a diverse collection of X-ray images for its AI-powered healthcare application. To train and evaluate its AI models, the client required thousands of original X-ray images covering different participant backgrounds, ethnicities, body regions and image types. Beyond image collection, the project also demanded detailed medical annotations, consistent labelling and expert assessment of condition severity and stages to ensure the dataset met the requirements of healthcare AI development",
    ],
    approach: [
      { title: "Global Database Screening", body: "Reviewed a global contributor database of 150K individuals to identify suitable participants based on project requirements and eligibility criteria" },
      { title: "Participant Selection & Image Collection", body: "Selected 5,000 unique participants and organized the fresh collection of 15,000 unique X-ray images specifically for the client. No images were downloaded or sourced from websites or publicly available online collections" },
      { title: "X-Ray Image Categorization", body: "Organized images using relevant attributes such as body region, X-ray view, image type, image quality and other project-specific metadata. Participant diversity, including ethnicity, was also considered where applicable" },
      { title: "Medical Image Annotation", body: "Labelled images according to the required anatomical regions, visible findings, abnormality types and relevant measurements or size-related attributes, following the client's annotation guidelines" },
      { title: "Medical Expert Review", body: "Onboarded medical subject matter experts to review the images and assess the severity and stage of the conditions represented, helping maintain clinical relevance and annotation accuracy" },
      { title: "Quality Validation & Dataset Delivery", body: "Conducted structured quality checks to verify image relevance, labelling consistency and annotation completeness before delivering the organized dataset" },
    ],
    results: [
      { body: "Provided access to original clinical X-ray images unavailable in public online datasets" },
      { body: "Filled critical data gaps across different patient demographics and clinical conditions" },
      { body: "Delivered image-level clinical assessments beyond basic image labelling" },
      { body: "Provided a dataset reviewed for condition severity and progression stages" },
      { body: "Eliminated dependence on generic, publicly available medical image collections" },
    ],
    outcome: {
      text: "Delivered 15,000 freshly collected and medically annotated X-ray images from 5,000 unique participants, supported by medical subject matter expert reviews. The structured dataset provided the client with relevant clinical imaging data for healthcare AI model training and evaluation",
    },
  },
  {
    slug: "egocentric-data-physical-ai",
    image: "caseEgo",
    num: "11",
    title: "Accelerating Physical AI Through Egocentric Data Collection",
    client: "Robotics & Automation Company",
    industry: "ai-ml",
    industryLabel: "AI/ML – Physical AI",
    service: "data-collection",
    alsoServices: ["ots-datasets"],
    serviceLabel: "Egocentric Video Data Collection",
    period: "Q1 2025",
    summary:
      "Collected first-person perspective household video recordings capturing everyday human activities, object handling and real-world interactions to support the development and training of Physical AI systems",
    metrics: [
      { value: "4,000", label: "Egocentric Hours" },
      { value: "9,300+", label: "Videos Collected" },
      { value: "40+", label: "Activity Types" },
      { value: "7 Weeks", label: "Project Duration" },
    ],
    challenge: [
      "The client needed large volumes of real-world, first-person video data to advance the development of Physical AI systems capable of understanding human actions and interacting with physical environments",
      "Conventional video datasets often lack the first-person perspective needed to capture how people naturally perform household tasks, handle everyday objects and interact with their surroundings. The client required a dedicated dataset featuring diverse household activities recorded from the perspective of the person performing them",
    ],
    approach: [
      { title: "Recording Setup", body: "Established first-person recording workflows using head-mounted camera setups to capture activities from the participant's perspective" },
      { title: "Household Activity Coverage", body: "Defined and covered 40+ household activity types, including routine tasks, object handling and everyday interactions" },
      { title: "Egocentric Video Recording", body: "Coordinated large-scale recording of natural household activities across different everyday settings" },
      { title: "Video Organization", body: "Organized recordings by activity type and relevant task categories to maintain structured dataset coverage" },
      { title: "Quality Validation", body: "Three levels of quality check for completeness, usability and adherence to project specifications before final delivery" },
    ],
    results: [
      { body: "Provided first-person household footage rather than relying on conventional third-person video datasets" },
      { body: "Captured natural human-object interactions and everyday task execution from the perspective of the person performing them" },
      { body: "Covered 40+ household activity types, expanding the range of real-world scenarios available for Physical AI development" },
      { body: "Created a structured collection of egocentric recordings aligned with the client's Physical AI data requirements" },
    ],
    outcome: {
      text: "Within seven weeks, Tutornet Solutions delivered 4,000 hours of egocentric video data across 9,300+ recordings, covering 40+ household activity types. The structured dataset provided the client with extensive first-person footage of everyday human activities and object interactions, creating a strong data foundation for Physical AI model training and development",
    },
    quote: {
      text: "Great team, great execution! We truly appreciate the effort and commitment they brought to this project.",
      by: "Program Manager, Robotics & Automation",
    },
  },
  {
    slug: "real-world-sound-library",
    image: "caseSound",
    num: "12",
    title: "Building A Real-World Sound Library For AI Training",
    client: "Global Consumer Electronics Brand",
    industry: "ai-ml",
    service: "data-collection",
    alsoServices: ["ots-datasets"],
    serviceLabel: "Environmental Sound & SFX Data Collection",
    period: "Q2 2026",
    summary:
      "A structured audio and video collection programme designed to capture original environmental sounds, distinct sound effects and everyday human-object interactions across diverse real-world settings",
    metrics: [
      { value: "2,000", label: "Audio Hours Delivered" },
      { value: "35,000+", label: "Audio Recordings" },
      { value: "35", label: "Sound Categories" },
      { value: "2 Weeks", label: "Project Duration" },
    ],
    challenge: [
      "The client needed a large and varied collection of authentic environmental sounds to train and evaluate AI systems. The challenge was to source original recordings across different sound types while maintaining consistent audio quality, category coverage and recording standards",
    ],
    approach: [
      { title: "35 Sound Categories", body: "Covered Ambience, Sound Effects (SFX) and Foley recordings" },
      { title: "Original Recordings", body: "Collected real-world sounds rather than relying on stock or downloaded audio libraries" },
      { title: "Structured Collection", body: "Organized recordings by sound type and relevant recording details" },
      { title: "Multi-Stage Quality Checks", body: "Reviewed recordings for clarity, noise, clipping, duration and technical compliance" },
      { title: "Re-recording & Validation", body: "Replaced recordings that did not meet the required standards" },
    ],
    results: [
      { title: "Wider Sound Coverage", body: "More sound types for broader AI recognition" },
      { title: "Real-World Audio Diversity", body: "Greater variety across everyday environments" },
      { title: "Better Training Foundation", body: "A richer dataset for AI training and evaluation" },
    ],
    outcome: {
      text: "Tutornet Solutions delivered 2,000 hours of environmental sound data across 35,000+ recordings in two weeks, giving the client a diverse, quality-checked audio collection aligned with its AI training requirements",
    },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
