import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { useState, type FormEvent } from "react";
import Button from "../../components/Button";
import { validateIdentity } from "../../lib/validation";
import type { Identity } from "../../types/quiz";

interface IdentityPageProps {
  identity: Identity;
  onChange: (field: keyof Identity, value: string) => void;
  onBack: () => void;
  onSubmit: () => void;
}

export default function IdentityPage({
  identity,
  onChange,
  onBack,
  onSubmit,
}: IdentityPageProps) {
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<keyof Identity, boolean>>>({});
  const errors = validateIdentity(identity);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length === 0) onSubmit();
  }

  return (
    <main className="flow-page">
      <section className="flow-card identity-card">
        <div className="flow-topline">
          <span className="flow-kicker">TINGGAL SELANGKAH LAGI</span>
          <span className="identity-step">IDENTITAS</span>
        </div>
        <div className="identity-copy">
          <div className="identity-icon">
            <LockKeyhole size={21} />
          </div>
          <p className="question-context">SEBELUM LIHAT HASIL</p>
          <h1>Kenalan dulu, yuk.</h1>
          <p className="identity-description">
            Isi nama dan email untuk melihat rangkuman preferensi belajarmu.
          </p>
        </div>

        <form className="identity-form" onSubmit={handleSubmit} noValidate>
          <label className="form-field">
            <span>Nama</span>
            <input
              autoComplete="name"
              type="text"
              name="name"
              placeholder="Contoh: Naya Putri"
              value={identity.name}
              onChange={(event) => onChange("name", event.target.value)}
              onBlur={() => setTouched((current) => ({ ...current, name: true }))}
              aria-invalid={Boolean((touched.name || submitted) && errors.name)}
              aria-describedby={(touched.name || submitted) && errors.name ? "name-error" : undefined}
            />
            {(touched.name || submitted) && errors.name && (
              <span className="field-error" id="name-error">{errors.name}</span>
            )}
          </label>
          <label className="form-field">
            <span>Email</span>
            <input
              autoComplete="email"
              type="email"
              name="email"
              placeholder="nama@email.com"
              value={identity.email}
              onChange={(event) => onChange("email", event.target.value)}
              onBlur={() => setTouched((current) => ({ ...current, email: true }))}
              aria-invalid={Boolean((touched.email || submitted) && errors.email)}
              aria-describedby={(touched.email || submitted) && errors.email ? "email-error" : undefined}
            />
            {(touched.email || submitted) && errors.email && (
              <span className="field-error" id="email-error">{errors.email}</span>
            )}
          </label>
          <p className="privacy-note">
            <LockKeyhole size={14} />
            Data ini hanya untuk simulasi dan tidak disimpan atau dikirim ke mana pun.
          </p>
          <div className="identity-actions">
            <Button variant="quiet" type="button" onClick={onBack} className="back-button">
              <ArrowLeft size={17} /> Kembali
            </Button>
            <Button type="submit">
              Lihat hasilku <ArrowRight size={17} />
            </Button>
          </div>
        </form>
      </section>
      <p className="flow-footnote">Preferensi belajar bukan label tetap—kamu bisa punya lebih dari satu.</p>
    </main>
  );
}
