// The four small two-tone illustrations share one stroke and fill palette.
const icons = {
  shield: (
    <>
      <path d="M24 4 41 10v12c0 9-7.6 16.8-17 21-9.4-4.2-17-12-17-21V10z" />
      <path d="M24 9.4 36 14v8c0 6.4-5.8 12.1-12 15.3z" fill="var(--gold)" stroke="none" />
      <path d="m16.5 22.3 5.2 5.3L32 17.4" strokeWidth="2.9"/>
    </>
  ),
  wallet: (
    <>
      <path d="m7 16.4 24-11a2 2 0 0 1 2.7 1.2l2.6 7.5" fill="var(--gold)" />
      <path d="M7 17.5a4 4 0 0 1 4-4h25a4 4 0 0 1 4 4V24M7 17.5V36a4 4 0 0 0 4 4h25a4 4 0 0 0 4-4v-3"/>
      <path d="M42 23H32a5 5 0 1 0 0 10h10z" fill="var(--gold)" />
      <path d="M32 28h1"/>
    </>
  ),
  file: (
    <>
      <path d="M25 42H11a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h17l9 9v7" />
      <path d="M27 5v10h10M15 16h6m-6 7h10m-10 7h5"/>
      <circle cx="34" cy="33.5" r="9.5" fill="var(--gold)" />
      <path d="m30 33.5 2.8 2.8 5-5.3" stroke="var(--ink)" />
    </>
  ),
  support: (
    <>
      <path d="M7 25v-3A17 17 0 0 1 41 22v7c0 7-4 11-11 11h-4" />
      <path d="M10 20h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3c-3 0-5-2.4-5-5v-4c0-2.6 2-5 5-5Zm28 0h-3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3c3 0 5-2.4 5-5v-4c0-2.6-2-5-5-5Z" fill="var(--gold)"/>
      <rect x="20" y="38" width="7" height="4.5" rx="2.25" fill="currentColor" />
    </>
  ),
};

export function ServiceIcon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.45"
      strokeLinejoin="round" strokeLinecap="round" className="service-icon" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}
