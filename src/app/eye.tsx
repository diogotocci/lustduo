/** Eye for the password toggle. Crossed out while the password is on screen. */
export function Eye({ crossed }: { crossed: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
      <path d="M1.8 12s3.8-6.5 10.2-6.5S22.2 12 22.2 12s-3.8 6.5-10.2 6.5S1.8 12 1.8 12z" />
      <circle cx="12" cy="12" r="3.1" />
      {crossed ? <path d="M4 20 L20 4" /> : null}
    </svg>
  );
}
