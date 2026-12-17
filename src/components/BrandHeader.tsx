import { BookOpenCheck } from "lucide-react";

interface BrandHeaderProps {
  onHome: () => void;
  showHomeLink?: boolean;
}

export default function BrandHeader({
  onHome,
  showHomeLink = true,
}: BrandHeaderProps) {
  return (
    <header className="site-header">
      <button className="brand" type="button" onClick={onHome} aria-label="BelajarPas, kembali ke awal">
        <span className="brand__mark" aria-hidden="true">
          <BookOpenCheck size={21} strokeWidth={2.2} />
        </span>
        <span>BelajarPas<span className="brand__dot">.</span></span>
      </button>
      {showHomeLink && (
        <span className="header-note">
          <span className="header-note__dot" />
          Kenali cara belajarmu
        </span>
      )}
    </header>
  );
}
