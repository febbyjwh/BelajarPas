export type LearningStyle = "visual" | "auditory" | "kinesthetic";

export interface AnswerOption {
  id: string;
  label: string;
  style: LearningStyle;
}

export interface QuizQuestion {
  id: number;
  prompt: string;
  context: string;
  options: AnswerOption[];
}

export type Screen = "landing" | "quiz" | "identity" | "result";

export interface Identity {
  name: string;
  email: string;
}

export type Scores = Record<LearningStyle, number>;
