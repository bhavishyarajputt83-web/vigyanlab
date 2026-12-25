// Quiz logic. Pure functions over the parsed data/quiz.json array.

export const QUIZ_CATEGORIES = ['physics', 'chemistry', 'biology', 'space'];

export function questionsByCategory(questions, category) {
  if (!category || category === 'all') return [...questions];
  return questions.filter((q) => q.category === category);
}

/** Deterministic shuffle when a seed is given (useful for tests). */
export function shuffle(items, seed) {
  const arr = [...items];
  let rand = Math.random;
  if (seed !== undefined) {
    let s = seed >>> 0;
    rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
  }
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function createQuiz(questions, { category = 'all', count = 10, seed } = {}) {
  const pool = shuffle(questionsByCategory(questions, category), seed);
  return pool.slice(0, Math.max(0, Math.min(count, pool.length)));
}

export function isCorrect(question, chosenIndex) {
  return chosenIndex === question.answerIndex;
}

/** answers: array of chosen option indexes, aligned with quiz order. */
export function scoreQuiz(quiz, answers) {
  let correct = 0;
  quiz.forEach((q, i) => { if (isCorrect(q, answers[i])) correct++; });
  return { correct, total: quiz.length, percent: quiz.length ? Math.round((correct / quiz.length) * 100) : 0 };
}
