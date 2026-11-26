// Site photography (optimised WebP in public/images/web). Excluded by request:
// speech-home-desk, vision-labeling, face-capture, balcony-photo, object-collection,
// localization-desk, edtech-lesson.

export type MediaKey = keyof typeof media;

export const media = {
  contributors: { src: "/images/web/contributor-group.webp", w: 1280, h: 720, alt: "A crowd of contributors with small groups highlighted, representing language teams matched to a project" },
  speechField: { src: "/images/web/speech-courtyard.webp", w: 1280, h: 720, alt: "A man on a railway platform speaking into his phone, with his voice shown as a glowing waveform" },
  conversation: { src: "/images/web/speech-conversation.webp", w: 1280, h: 720, alt: "Two voice waveforms side by side, one blue and one orange, representing two languages in conversation" },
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
} as const;
