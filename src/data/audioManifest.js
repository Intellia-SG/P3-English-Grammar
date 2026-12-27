// Central manifest for ElevenLabs MP3 narration (Primary 3 · 12-lesson grammar module).
export const STAGE_AUDIO = {
  welcome: {
    file: './audio/guide-welcome.mp3',
    text: 'Hello Explorer! I am Pip the Owl. Ready to level up your Primary Three English grammar across twelve detailed lessons?',
  },
  overview: {
    file: './audio/guide-overview.mp3',
    text: 'Welcome to Primary Three English Grammar. Explore twelve deeper lessons covering Noun, Pronoun, Verb, Adjective, Adverb, Articles, Preposition, Conjunction, Tenses, Sentences, Subject and Predicate, and Punctuation.',
  },
  lessons: {
    file: './audio/guide-lessons.mp3',
    text: 'Choose any Primary Three grammar lesson below. Each lesson builds deeper rules, visual diagrams, an interactive mini-lab, common exam mistakes, quick checks, and a clear summary.',
  },
  practice: {
    file: './audio/guide-practice.mp3',
    text: 'Welcome to Primary Three Exam Practise! Pick any of the twelve sets. Each set contains five focused questions with voice hints and detailed explanations.',
  },
  quiz: {
    file: './audio/guide-quiz.mp3',
    text: 'Welcome to the Primary Three English Grammar Exam! Answer twelve challenging questions covering all twelve lessons. There are no hints during the exam.',
  },
  results: {
    file: './audio/guide-results.mp3',
    text: 'Well done for completing the Primary Three exam! Review your mastery bars by topic and study every explanation below.',
  },
  finish: {
    file: './audio/guide-finish.mp3',
    text: 'Congratulations! You completed all twelve Primary Three English grammar lessons and earned your Intellia360 Mastery Badge!',
  },
};

export function lessonAudioPath(lessonId) {
  return `./audio/lessons/${lessonId}.mp3`;
}

export function worldIntroAudioPath(worldId) {
  return `./audio/worlds/${worldId}-intro.mp3`;
}

export function questionAudioPath(questionId) {
  return `./audio/questions/${questionId}.mp3`;
}

export function hintAudioPath(questionId) {
  return `./audio/hints/${questionId}-hint.mp3`;
}

export function formatForSpeech(rawText) {
  return String(rawText ?? '')
    .replace(/___/g, 'blank')
    .replace(/—/g, ', ')
    .replace(/…/g, ' ')
    .replace(/\|/g, ' ')
    .replace(/→/g, ' becomes ')
    .replace(/∅/g, 'no article')
    .replace(/\bNOT\b/g, 'not')
    .replace(/&/g, ' and ')
    .replace(/\s+/g, ' ')
    .trim();
}
