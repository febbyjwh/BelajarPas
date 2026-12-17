import { RotateCcw, Sparkles } from "lucide-react";
import Button from "../../components/Button";
import { styleDescriptions, styleLabels } from "../../lib/scoring";
import type { LearningStyle, Scores } from "../../types/quiz";

interface ResultPageProps {
  name: string;
  scores: Scores;
  topStyles: LearningStyle[];
  onRestart: () => void;
}

const styleTone: Record<LearningStyle, string> = {
  visual: "purple",
  auditory: "blue",
  kinesthetic: "lime",
};

const styleTips: Record<LearningStyle, string> = {
  visual: "Coba ubah satu topik jadi diagram atau peta konsep.",
  auditory: "Coba jelaskan satu materi dengan suaramu sendiri.",
  kinesthetic: "Coba mulai belajar berikutnya dengan satu soal praktik.",
};

export default function ResultPage({
  name,
  scores,
  topStyles,
  onRestart,
}: ResultPageProps) {
  const firstName = name.trim().split(/\s+/)[0] || "Teman";
  const isCombination = topStyles.length > 1;
  const title = isCombination
    ? "Kamu punya kombinasi gaya belajar!"
    : `Kamu cenderung ${styleLabels[topStyles[0]].toLowerCase()}.`;

  return (
    <main className="result-page">
      <section className="result-card">
        <div className="result-card__decor" aria-hidden="true">
          <span className="result-star">✳</span>
          <span className="result-spark">✦</span>
        </div>
        <p className="eyebrow">HASIL KUIS BELAJARPAS</p>
        <p className="result-greeting">Hai, {firstName} <span>✦</span></p>
        <h1>{title}</h1>
        <p className="result-summary">
          {isCombination
            ? "Beberapa cara belajar terasa sama kuatnya buatmu. Itu bisa jadi modal yang fleksibel—pilih strategi sesuai materi dan situasi."
            : styleDescriptions[topStyles[0]]}
        </p>

        <div className="score-list" aria-label="Skor preferensi belajar">
          {(["visual", "auditory", "kinesthetic"] as LearningStyle[]).map((style) => {
            const percentage = (scores[style] / 8) * 100;
            const isTop = topStyles.includes(style);
            return (
              <div className={`score-row${isTop ? " score-row--top" : ""}`} key={style}>
                <div className="score-row__label">
                  <span className={`score-indicator score-indicator--${styleTone[style]}`} />
                  <span>{styleLabels[style]}</span>
                  {isTop && <span className="top-label">PALING KUAT</span>}
                </div>
                <div className="score-row__track">
                  <span
                    className={`score-row__fill score-row__fill--${styleTone[style]}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <strong className="score-row__value">{scores[style]}</strong>
              </div>
            );
          })}
        </div>

        <div className="result-insight">
          <div className="result-insight__icon"><Sparkles size={18} /></div>
          <div>
            <strong>Coba langkah kecil ini</strong>
            <p>{topStyles.map((style) => styleTips[style]).join(" ")}</p>
          </div>
        </div>
        <p className="result-disclaimer">
          Hasil ini adalah refleksi preferensi, bukan tes kemampuan atau diagnosis.
        </p>
        <div className="result-actions">
          <Button onClick={onRestart}>
            Ulangi kuis <RotateCcw size={16} />
          </Button>
        </div>
      </section>
    </main>
  );
}
