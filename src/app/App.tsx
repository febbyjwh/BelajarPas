import BrandHeader from "../components/BrandHeader";
import { questions } from "../data/questions";
import IdentityPage from "../features/identity/IdentityPage";
import LandingPage from "../features/landing/LandingPage";
import QuizPage from "../features/quiz/QuizPage";
import ResultPage from "../features/result/ResultPage";
import { scoreAnswers } from "../lib/scoring";
import { useQuiz } from "./useQuiz";

export default function App() {
  const quiz = useQuiz();
  const { state } = quiz;

  return (
    <div className={`app-shell app-shell--${state.screen} min-h-screen`}>
      <BrandHeader onHome={quiz.restart} showHomeLink={state.screen !== "landing"} />
      {state.screen === "landing" && <LandingPage onStart={quiz.start} />}
      {state.screen === "quiz" && (
        <QuizPage
          question={questions[state.questionIndex]}
          index={state.questionIndex}
          total={questions.length}
          selected={state.answers[state.questionIndex]}
          onSelect={quiz.selectAnswer}
          onPrevious={quiz.previous}
          onNext={quiz.next}
        />
      )}
      {state.screen === "identity" && (
        <IdentityPage
          identity={state.identity}
          onChange={quiz.updateIdentity}
          onBack={quiz.backToQuiz}
          onSubmit={quiz.showResult}
        />
      )}
      {state.screen === "result" && (
        <ResultPage
          name={state.identity.name}
          scores={scoreAnswers(state.answers).scores}
          topStyles={scoreAnswers(state.answers).topStyles}
          onRestart={quiz.restart}
        />
      )}
      <footer className="site-footer">
        <span>© 2026 BelajarPas</span>
        <span>Kenali dirimu. Temukan caramu.</span>
      </footer>
    </div>
  );
}
