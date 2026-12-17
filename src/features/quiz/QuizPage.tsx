import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Button from "../../components/Button";
import type { LearningStyle, QuizQuestion } from "../../types/quiz";

interface QuizPageProps {
  question: QuizQuestion;
  index: number;
  total: number;
  selected: LearningStyle | null;
  onSelect: (style: LearningStyle) => void;
  onPrevious: () => void;
  onNext: () => void;
}

const optionLetters = ["A", "B", "C"];

export default function QuizPage({
  question,
  index,
  total,
  selected,
  onSelect,
  onPrevious,
  onNext,
}: QuizPageProps) {
  const progress = ((index + 1) / total) * 100;
  const isLast = index === total - 1;

  return (
    <main className="flow-page">
      <section className="flow-card quiz-card">
        <div className="flow-topline">
          <span className="flow-kicker">KUIS PREFERENSI BELAJAR</span>
          <span className="question-count">
            <strong>{String(index + 1).padStart(2, "0")}</strong> /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-label="Progres kuis"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={index + 1}
        >
          <span style={{ width: `${progress}%` }} />
        </div>

        <div className="question-content">
          <section className="situation-card" aria-label="Situasi">
            <span className="situation-card__label">SITUASI</span>
            <p className="question-context">{question.context}</p>
          </section>
          <h1>{question.prompt}</h1>
          <p className="question-hint">
            Pilih jawaban yang paling menggambarkan kebiasaanmu.
          </p>
          <div className="answer-list" role="radiogroup" aria-label="Pilihan jawaban">
            {question.options.map((option, optionIndex) => {
              const isSelected = selected === option.style;
              return (
                <button
                  type="button"
                  className={`answer-option${isSelected ? " answer-option--selected" : ""}`}
                  key={option.id}
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelect(option.style)}
                >
                  <span className="answer-option__letter">
                    {isSelected ? <Check size={17} /> : optionLetters[optionIndex]}
                  </span>
                  <span className="answer-option__label">{option.label}</span>
                  <span className="answer-option__radio" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="quiz-navigation">
          <Button
            variant="quiet"
            onClick={onPrevious}
            disabled={index === 0}
            className="back-button"
          >
            <ArrowLeft size={17} /> Sebelumnya
          </Button>
          <Button onClick={onNext} disabled={!selected}>
            {isLast ? "Lanjut isi data" : "Berikutnya"}
            <ArrowRight size={17} />
          </Button>
        </div>
      </section>
      <p className="flow-footnote">
        Tidak ada jawaban benar atau salah. Jawab sesuai kebiasaanmu.
      </p>
    </main>
  );
}
