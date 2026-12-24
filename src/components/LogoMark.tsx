/** The leaf inside the green hexagon. Same drawing as src/app/icon.svg. */
export default function LogoMark() {
  return (
    <div className="logo-mark" aria-hidden="true">
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        <path d="M28 70C21 42 44 22 79 22C81 56 60 80 28 70Z" fill="#0A2212" />
        <path d="M24 76C36 63 46 52 66 36M38 61L37 46M49 50L63 53" fill="none" stroke="#5FA843" strokeWidth="4" strokeLinecap="round" />
        <path d="M24 76L30 69" fill="none" stroke="#0A2212" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
