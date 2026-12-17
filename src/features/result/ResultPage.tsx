import {
  ArrowRight,
  Check,
  Ear,
  Eye,
  Hand,
  RotateCcw,
  Sparkles,
  Timer,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Button from "../../components/Button";
import { learningProfiles, learningStyles } from "../../data/learningProfiles";
import { styleLabels } from "../../lib/scoring";
import type { LearningStyle, Scores } from "../../types/quiz";

interface ResultPageProps {
  name: string;
  scores: Scores;
  topStyles: LearningStyle[];
  onRestart: () => void;
}

const styleIcons: Record<LearningStyle, LucideIcon> = {
  visual: Eye,
  auditory: Ear,
  kinesthetic: Hand,
};

const styleTone: Record<LearningStyle, string> = {
  visual: "purple",
  auditory: "blue",
  kinesthetic: "lime",
};

function PreferenceProfileCard({ style }: { style: LearningStyle }) {
  const profile = learningProfiles[style];
  const Icon = styleIcons[style];

  return (
    <article className={`profile-card profile-card--${profile.tone}`}>
      <header className="profile-card__header">
        <span className={`profile-card__icon profile-card__icon--${profile.tone}`}>
          <Icon size={20} strokeWidth={2.1} />
        </span>
        <span className="profile-card__category">{profile.label}</span>
      </header>
      <h3>{profile.headline}</h3>
      <p className="profile-card__description">{profile.description}</p>

      <section className="profile-card__section">
        <h4>Kebiasaan yang mungkin terasa akrab</h4>
        <ul className="profile-list profile-list--habits">
          {profile.habits.map((habit) => (
            <li key={habit}>
              <Check size={15} aria-hidden="true" />
              <span>{habit}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="profile-card__section">
        <h4>Empat cara yang bisa kamu coba</h4>
        <ol className="recommendation-list">
          {profile.recommendations.map((recommendation, index) => (
            <li key={recommendation}>
              <span className="recommendation-list__number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{recommendation}</span>
            </li>
          ))}
        </ol>
      </section>

      <aside className={`profile-tip profile-tip--${profile.tone}`}>
        <Sparkles size={17} aria-hidden="true" />
        <p>
          <strong>Tips khusus {profile.label.toLowerCase()}</strong>
          <span>{profile.tip}</span>
        </p>
      </aside>
    </article>
  );
}

function LearningChallenge({ style }: { style: LearningStyle }) {
  const profile = learningProfiles[style];

  return (
    <article className={`challenge-card challenge-card--${profile.tone}`}>
      <div className="challenge-card__header">
        <span className={`profile-card__icon profile-card__icon--${profile.tone}`}>
          <Timer size={19} />
        </span>
        <div>
          <span className="profile-card__category">{profile.label}</span>
          <h3>Tantangan 15 menit</h3>
        </div>
      </div>
      <ol className="challenge-steps">
        {profile.challenge.map((step, index) => (
          <li key={step}>
            <span className="challenge-steps__time">5 menit</span>
            <span className="challenge-steps__title">{step}</span>
            <span className="challenge-steps__number">0{index + 1}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}

export default function ResultPage({
  name,
  scores,
  topStyles,
  onRestart,
}: ResultPageProps) {
  const firstName = name.trim().split(/\s+/)[0] || "Teman";
  const isCombination = topStyles.length > 1;
  const standoutStyles = topStyles.map((style) => styleLabels[style]);
  const resultSummary = isCombination
    ? `${standoutStyles.join(" dan ")} sama-sama menonjol dari jawabanmu. Kamu bisa memadukan keduanya sesuai materi dan situasi.`
    : `Preferensi ${styleLabels[topStyles[0]]} paling menonjol dari jawabanmu. Lihat ide yang bisa kamu coba, lalu pilih yang terasa cocok.`;

  return (
    <main className="result-page">
      <div className="result-layout">
        <section className="result-card" aria-labelledby="result-title">
          <div className="result-card__decor" aria-hidden="true">
            <span className="result-star">✳</span>
            <span className="result-spark">✦</span>
          </div>
          <p className="eyebrow">HASIL KUIS BELAJARPAS</p>
          <p className="result-greeting">Hai, {firstName} <span>✦</span></p>
          <h1 id="result-title">
            {isCombination
              ? "Ini kombinasi preferensi belajarmu."
              : "Ini profil belajarmu."}
          </h1>
          <p className="result-summary">{resultSummary}</p>

          <div className="score-list" aria-label="Skor preferensi belajar">
            {learningStyles.map((style) => {
              const percentage = (scores[style] / 8) * 100;
              const isTop = topStyles.includes(style);
              return (
                <div
                  className={`score-row${isTop ? " score-row--top" : ""}`}
                  key={style}
                >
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

          <p className="result-disclaimer">
            Ini refleksi preferensi, bukan diagnosis atau ukuran kemampuan. Kamu bisa
            menggunakan ketiga pendekatan; preferensi dapat berbeda tergantung materi
            dan situasi.
          </p>
        </section>

        <section className="profile-section" aria-labelledby="profile-section-title">
          <div className="result-section-heading">
            <p className="eyebrow">PROFIL PERSONALMU</p>
            <h2 id="profile-section-title">
              {isCombination
                ? "Beberapa cara belajar yang menonjol."
                : "Kenali cara belajarmu lebih dekat."}
            </h2>
            <p>
              Anggap ini sebagai titik awal untuk bereksperimen, bukan label tetap.
            </p>
          </div>
          <div className={`profile-grid${topStyles.length === 1 ? " profile-grid--single" : ""}`}>
            {topStyles.map((style) => (
              <PreferenceProfileCard key={style} style={style} />
            ))}
          </div>
        </section>

        <section className="challenge-section" aria-labelledby="challenge-title">
          <div className="result-section-heading">
            <p className="eyebrow">LANGKAH KECIL, HASIL NYATA</p>
            <h2 id="challenge-title">Coba cara ini saat belajar!</h2>
            <p>
              Siapkan timer dan coba tantangan 15 menit yang sesuai dengan preferensimu.
            </p>
          </div>
          <div className={`challenge-grid${topStyles.length === 1 ? " challenge-grid--single" : ""}`}>
            {topStyles.map((style) => (
              <LearningChallenge key={style} style={style} />
            ))}
          </div>
        </section>

        <div className="result-actions">
          <Button onClick={onRestart}>
            Ulangi kuis <RotateCcw size={16} />
          </Button>
          <span className="result-actions__note">
            Pilih strategi yang cocok dengan materi hari ini.
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </div>
      </div>
    </main>
  );
}
