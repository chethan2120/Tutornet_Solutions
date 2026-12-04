// Site photography (optimised WebP in public/images/web), all from the client's Drive folder.
// Older photos in public/images are kept on disk by request but must not be referenced.

export type MediaKey = keyof typeof media;

export const media = {
  speechField: { src: "/images/web/voice-studio.webp", w: 1600, h: 900, alt: "A speaker in headphones recording into a studio microphone, with the recording shown as a glowing waveform" },
  conversation: { src: "/images/web/translation-hub.webp", w: 1600, h: 900, alt: "A Hindi character flowing through a translation hub into English, Japanese, Korean, Chinese, Tamil and Gujarati" },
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
  annoLidar: { src: "/images/web/lidar-annotation.webp", w: 1600, h: 900, alt: "A point-cloud sedan inside a glowing 3D bounding box, labelled Vehicle · 3D" },
  annoSegmentation: { src: "/images/web/image-segmentation.webp", w: 1600, h: 900, alt: "A pixel grid split into two blue tones inside a glowing ellipse" },
  annoEntity: { src: "/images/web/text-entity.webp", w: 1600, h: 900, alt: "Glowing chips labelled PERSON, LOCATION and DATE over lines of text" },
  annoTracking: { src: "/images/web/video-tracking.webp", w: 1600, h: 900, alt: "Three video frames tracking one marked object, labelled ID 07 · frames 1–3" },
  capLabelling: { src: "/images/web/cap-labelling-mid.webp", w: 1600, h: 900, alt: "A mug in a bounding box tagged Object, headphones tagged Speaker, and the word Place highlighted as an entity" },
  capClassification: { src: "/images/web/cap-classification-mid.webp", w: 1600, h: 900, alt: "Three floating samples: a street photo tagged Image, a sentiment chip tagged Positive, and a waveform tagged Audio" },
  capSegmentation: { src: "/images/web/cap-segmentation-mid.webp", w: 1600, h: 900, alt: "A cup and an apple, the apple covered by a segmentation mask, with a waveform and a timeline behind them" },
  capValidation: { src: "/images/web/cap-validation-mid.webp", w: 1600, h: 900, alt: "A pedestrian on a dark street, with a missing mark corrected by a bounding box labelled Pedestrian" },
} as const;
