import { useReducer } from "react";
import { questions } from "../data/questions";
import { isIdentityValid } from "../lib/validation";
import type { Identity, LearningStyle, Screen } from "../types/quiz";

interface QuizState {
  screen: Screen;
  questionIndex: number;
  answers: Array<LearningStyle | null>;
  identity: Identity;
}

type QuizAction =
  | { type: "start" }
  | { type: "select-answer"; style: LearningStyle }
  | { type: "previous" }
  | { type: "next" }
  | { type: "back-to-quiz" }
  | { type: "update-identity"; field: keyof Identity; value: string }
  | { type: "show-result" }
  | { type: "restart" };

const initialState = (): QuizState => ({
  screen: "landing",
  questionIndex: 0,
  answers: Array(questions.length).fill(null),
  identity: { name: "", email: "" },
});

function reducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case "start":
      return { ...state, screen: "quiz" };
    case "select-answer": {
      if (state.screen !== "quiz") return state;
      const answers = [...state.answers];
      answers[state.questionIndex] = action.style;
      return { ...state, answers };
    }
    case "previous":
      if (state.screen !== "quiz" || state.questionIndex === 0) return state;
      return { ...state, questionIndex: state.questionIndex - 1 };
    case "next":
      if (
        state.screen !== "quiz" ||
        !state.answers[state.questionIndex]
      ) {
        return state;
      }
      if (state.questionIndex === questions.length - 1) {
        return { ...state, screen: "identity" };
      }
      return { ...state, questionIndex: state.questionIndex + 1 };
    case "back-to-quiz":
      if (state.screen !== "identity") return state;
      return {
        ...state,
        screen: "quiz",
        questionIndex: questions.length - 1,
      };
    case "update-identity":
      if (state.screen !== "identity") return state;
      return {
        ...state,
        identity: { ...state.identity, [action.field]: action.value },
      };
    case "show-result":
      if (
        state.screen !== "identity" ||
        state.answers.some((answer) => answer === null) ||
        !isIdentityValid(state.identity)
      ) {
        return state;
      }
      return { ...state, screen: "result" };
    case "restart":
      return initialState();
    default:
      return state;
  }
}

export function useQuiz() {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);

  return {
    state,
    start: () => dispatch({ type: "start" }),
    selectAnswer: (style: LearningStyle) =>
      dispatch({ type: "select-answer", style }),
    previous: () => dispatch({ type: "previous" }),
    next: () => dispatch({ type: "next" }),
    backToQuiz: () => dispatch({ type: "back-to-quiz" }),
    updateIdentity: (field: keyof Identity, value: string) =>
      dispatch({ type: "update-identity", field, value }),
    showResult: () => dispatch({ type: "show-result" }),
    restart: () => dispatch({ type: "restart" }),
  };
}
