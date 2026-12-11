// The Bluprint mark: a sheet of blueprint paper (a rounded frame over a faint grid) with a
// drafted B. One color through currentColor, so it follows the theme; the caller sets the
// size and the color via className.
export default function BluprintMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M9.5 3v26M16 3v26M22.5 3v26M3 9.5h26M3 16h26M3 22.5h26"
        strokeWidth="1"
        opacity="0.3"
      />
      <rect x="3" y="3" width="26" height="26" rx="5" strokeWidth="2" />
      <path
        d="M11.4 9.5V22.5H17.4A3.25 3.25 0 0 0 17.4 16H11.4M11.4 16H16.7A3.25 3.25 0 0 0 16.7 9.5H11.4"
        strokeWidth="2.6"
      />
    </svg>
  );
}
