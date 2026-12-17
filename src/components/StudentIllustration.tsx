interface StudentIllustrationProps {
  className?: string;
}

export default function StudentIllustration({
  className = "",
}: StudentIllustrationProps) {
  return (
    <div
      className={`student-art ${className}`.trim()}
      role="img"
      aria-label="Ilustrasi dua siswa remaja"
    >
      <div className="student-art__backdrop" aria-hidden="true">
        <div className="student-art__window">
          <span />
          <span />
          <span />
        </div>
        <div className="student-art__board">
          <span />
          <span />
        </div>
        <div className="student-art__desk" />
        <span className="student-art__shape student-art__shape--purple" />
        <span className="student-art__shape student-art__shape--blue" />
        <span className="student-art__shape student-art__shape--lime" />
      </div>
      <img
        className="student-art__character student-art__character--girl"
        src="/illustrations/student-girl.svg"
        alt=""
        aria-hidden="true"
      />
      <img
        className="student-art__character student-art__character--boy"
        src="/illustrations/student-boy.svg"
        alt=""
        aria-hidden="true"
      />
      <div className="student-art__caption">
        <span className="caption-dot" />
        Belajar dengan caramu
      </div>
    </div>
  );
}
