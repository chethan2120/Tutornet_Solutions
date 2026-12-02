// Site photography (optimised WebP in public/images/web). Excluded by request:
// speech-home-desk, vision-labeling, face-capture, balcony-photo, object-collection,
// localization-desk, edtech-lesson.

export type MediaKey = keyof typeof media;

export const media = {
  speechField: { src: "/images/web/voice-studio.webp", w: 1600, h: 900, alt: "A speaker in headphones recording into a studio microphone, with the recording shown as a glowing waveform" },
  conversation: { src: "/images/web/translation-hub.webp", w: 1600, h: 900, alt: "A Hindi character flowing through a translation hub into English, Japanese, Korean, Chinese, Tamil and Gujarati" },
  medical: { src: "/images/web/medical-transcription.webp", w: 1280, h: 720, alt: "Headphones beneath a glowing audio waveform, representing careful transcription" },
  annotate: { src: "/images/web/annotate-screen.webp", w: 1280, h: 720, alt: "Lines of text with one passage highlighted in orange, representing data being labelled" },
  archive: { src: "/images/web/archive-photos.webp", w: 1152, h: 864, alt: "Old printed photographs spread on a table, ready to be collected and labelled" },
  evaluation: { src: "/images/web/llm-evaluation.webp", w: 1280, h: 720, alt: "A glowing blue tick card beside an orange cross card, representing AI answers being judged" },
  quality: { src: "/images/web/quality-review.webp", w: 1280, h: 720, alt: "A stream of light passing through a row of glass rings, representing quality checks" },
  lesson: { src: "/images/web/lesson-camera.webp", w: 1152, h: 864, alt: "A camera on a tripod beside an open notebook, set up to record a lesson" },
  textbooks: { src: "/images/web/textbooks.webp", w: 1152, h: 864, alt: "A neat stack of blue and white textbooks" },
  tutoring: { src: "/images/web/tutoring-table.webp", w: 1152, h: 864, alt: "A bright study table with two chairs and a book, ready for a tutoring session" },
  library: { src: "/images/web/library-aisle.webp", w: 864, h: 1152, alt: "A long library aisle lined with shelves of blue-bound volumes" },
  desk: { src: "/images/web/hero-desk.webp", w: 1280, h: 720, alt: "A quiet desk at dusk with a lamp, notebook and laptop" },
  studio: { src: "/images/web/studio-desk.webp", w: 1280, h: 720, alt: "An open notebook and laptop on a desk in low blue light" },
  aiBrain: { src: "/images/web/ai-brain.webp", w: 1600, h: 1131, alt: "A glowing digital brain rising from an AI processor chip" },
  hindiLearning: { src: "/images/web/hindi-learning.webp", w: 1600, h: 893, alt: "Hindi letters floating out of a laptop showing a Devanagari learning interface" },
  sprintScope: { src: "/images/web/sprint-scope.webp", w: 1600, h: 893, alt: "A magnifying glass over a path linking reports, objectives and checklists" },
  sprintPrepare: { src: "/images/web/sprint-prepare.webp", w: 1600, h: 891, alt: "A team on a glowing platform connected to cards in several scripts" },
  sprintRampUp: { src: "/images/web/sprint-ramp-up.webp", w: 1600, h: 900, alt: "A learner beside a training video screen, with their mind lit up" },
  sprintImplement: { src: "/images/web/sprint-implement.webp", w: 1600, h: 900, alt: "Streams of blue and orange light moving in parallel lanes" },
  sprintNavigate: { src: "/images/web/sprint-navigate.webp", w: 1600, h: 813, alt: "A blue thumbs-up card beside an orange thumbs-down card, representing feedback" },
  dataPrivacy: { src: "/images/web/data-privacy.webp", w: 1600, h: 900, alt: "A padlock over a glowing globe, linked to protected files, people and devices" },
  largeScale: { src: "/images/web/large-scale.webp", w: 1600, h: 900, alt: "A rising bar chart with an arrow climbing upward" },
  projectDelivery: { src: "/images/web/project-delivery.webp", w: 1600, h: 900, alt: "A blue hand and an orange hand meeting in a handshake" },
} as const;
