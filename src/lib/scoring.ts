import type { LearningStyle, Scores } from "../types/quiz";

export const styleLabels: Record<LearningStyle, string> = {
  visual: "Visual",
  auditory: "Auditori",
  kinesthetic: "Kinestetik",
};

export const emptyScores = (): Scores => ({
  visual: 0,
  auditory: 0,
  kinesthetic: 0,
});

export function scoreAnswers(
  answers: Array<LearningStyle | null>,
): { scores: Scores; topStyles: LearningStyle[] } {
  const scores = emptyScores();

  for (const answer of answers) {
    if (answer) scores[answer] += 1;
  }

  const highestScore = Math.max(...Object.values(scores));
  const topStyles = (Object.keys(scores) as LearningStyle[]).filter(
    (style) => scores[style] === highestScore && highestScore > 0,
  );

  return { scores, topStyles };
}

export const styleDescriptions: Record<LearningStyle, string> = {
  visual:
    "Kamu cenderung lebih mudah menangkap informasi saat bisa melihat bentuk, pola, warna, atau susunan idenya. Coba peta konsep, diagram, dan catatan visual.",
  auditory:
    "Kamu cenderung terbantu oleh suara dan percakapan. Coba menjelaskan materi dengan kata-katamu sendiri, berdiskusi, atau mendengarkan rekaman ringkas.",
  kinesthetic:
    "Kamu cenderung belajar sambil melakukan. Coba latihan soal, simulasi, eksperimen, atau memecah materi menjadi aktivitas singkat.",
};
