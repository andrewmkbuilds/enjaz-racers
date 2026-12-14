export default function RacingSilhouette({ className }) {
  return (
    <svg
      viewBox="0 0 240 64"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M4 44h28l16-15h42l16-9h54l20 14 36 5 8 5H4z" />
      <circle cx="60" cy="45" r="9" />
      <circle cx="176" cy="45" r="9" />
    </svg>
  );
}