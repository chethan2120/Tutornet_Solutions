/**
 * One greeting per script, plus plain letters of that script. The greetings fill the homepage
 * script wall; greetings and letters together draw the voice wave in the homepage hero.
 */
export type Greeting = { text: string; lang: string; code: string; letters: string };

export const greetings: Greeting[] = [
  { text: "नमस्ते", lang: "Hindi", code: "hi", letters: "अ आ क ग च ज ट त न प म र ल स ह" },
  { text: "வணக்கம்", lang: "Tamil", code: "ta", letters: "அ ஆ க ச ட த ந ப ம ய ர ல வ ழ ற" },
  { text: "నమస్కారం", lang: "Telugu", code: "te", letters: "అ ఆ క గ చ జ ట త న ప మ ర ల స హ" },
  { text: "নমস্কার", lang: "Bengali", code: "bn", letters: "অ আ ক গ চ জ ট ত ন প ম র ল স হ" },
  { text: "नमस्कार", lang: "Marathi", code: "mr", letters: "अ इ क ख घ छ ठ ड थ ध भ य व श ळ" },
  { text: "નમસ્તે", lang: "Gujarati", code: "gu", letters: "અ આ ક ગ ચ જ ટ ત ન પ મ ર લ સ હ" },
  { text: "ನಮಸ್ಕಾರ", lang: "Kannada", code: "kn", letters: "ಅ ಆ ಕ ಗ ಚ ಜ ಟ ತ ನ ಪ ಮ ರ ಲ ಸ ಹ" },
  { text: "നമസ്കാരം", lang: "Malayalam", code: "ml", letters: "അ ആ ക ഗ ച ജ ട ത ന പ മ ര ല സ ഹ" },
  { text: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", lang: "Punjabi", code: "pa", letters: "ਅ ਆ ਕ ਗ ਚ ਜ ਟ ਤ ਨ ਪ ਮ ਰ ਲ ਸ ਹ" },
  { text: "ନମସ୍କାର", lang: "Odia", code: "or", letters: "ଅ ଆ କ ଗ ଚ ଜ ଟ ତ ନ ପ ମ ର ଲ ସ ହ" },
  { text: "آداب", lang: "Urdu", code: "ur", letters: "ا ب پ ت ج د ر س ع ف ک ل م ن ہ" },
  { text: "নমস্কাৰ", lang: "Assamese", code: "as", letters: "অ আ ক খ গ ঘ চ জ ৰ ৱ ত ন প ম হ" },
];
