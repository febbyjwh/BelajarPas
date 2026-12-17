import {
  ArrowDown,
  ArrowRight,
  Ear,
  Eye,
  Hand,
  Sparkles,
} from "lucide-react";
import Button from "../../components/Button";
import StudentIllustration from "../../components/StudentIllustration";

interface LandingPageProps {
  onStart: () => void;
}

const styles = [
  {
    name: "Visual",
    detail: "Melihat pola, bentuk, dan gambaran besar.",
    icon: Eye,
    tone: "purple",
  },
  {
    name: "Auditori",
    detail: "Mendengar, berdiskusi, dan menjelaskan.",
    icon: Ear,
    tone: "blue",
  },
  {
    name: "Kinestetik",
    detail: "Mencoba langsung dan belajar sambil bergerak.",
    icon: Hand,
    tone: "lime",
  },
];

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <main>
      <section className="landing-hero">
        <div className="hero-copy">
          <p className="eyebrow eyebrow--light">
            <Sparkles size={14} /> Kuis preferensi belajar
          </p>
          <h1>
            Belajar lebih pas
            <br />
            <span>dimulai dari</span> <em>kenal diri.</em>
          </h1>
          <p className="hero-copy__body">
            Temukan cara belajar yang paling terasa cocok buatmu lewat 8
            pertanyaan ringan tentang keseharian siswa.
          </p>
          <div className="hero-actions">
            <Button onClick={onStart} className="button--lime">
              Mulai kuis <ArrowRight size={18} />
            </Button>
            <span className="hero-time">± 3 menit · tanpa jawaban benar/salah</span>
          </div>
        </div>
        <StudentIllustration />
      </section>

      <section className="intro-section content-wrap">
        <div className="section-heading">
          <p className="eyebrow">MULAI DARI SINI</p>
          <h2>
            Setiap orang punya
            <br />
            <span>cara belajar yang unik.</span>
          </h2>
        </div>
        <div className="intro-aside">
          <p>
            Kuis ini membantu kamu mengenali preferensi belajar—bukan memberi
            label atau membatasi cara kamu berkembang.
          </p>
          <a className="text-link" href="#gaya-belajar">
            Kenali 3 preferensi <ArrowDown size={16} />
          </a>
        </div>
      </section>

      <section className="styles-section content-wrap" id="gaya-belajar">
        <div className="styles-grid">
          {styles.map(({ name, detail, icon: Icon, tone }, index) => (
            <article className="style-card" key={name}>
              <div className={`style-card__icon style-card__icon--${tone}`}>
                <Icon size={22} strokeWidth={2.1} />
              </div>
              <span className="style-card__number">0{index + 1}</span>
              <h3>{name}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="closing-cta content-wrap">
        <div>
          <p className="eyebrow eyebrow--light">SIAP KENAL LEBIH DEKAT?</p>
          <h2>Mulai dari rasa ingin tahu.</h2>
          <p>Jawab santai, pilih yang paling menggambarkan dirimu.</p>
        </div>
        <Button onClick={onStart} className="button--lime">
          Mulai kuis <ArrowRight size={18} />
        </Button>
      </section>
    </main>
  );
}
