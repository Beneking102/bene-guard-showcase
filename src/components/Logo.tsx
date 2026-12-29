/** The shield of the extension in the colours of this website. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-edge" x1="5" y1="3" x2="27" y2="29" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffc7a8" />
          <stop offset="1" stopColor="#ff7f8f" />
        </linearGradient>
      </defs>
      <path d="M16 3.2 26.5 6.6v8.7c0 6.6-4.2 11.2-10.5 13.5C9.7 26.5 5.5 21.9 5.5 15.3V6.6Z" fill="#ff9c86" fillOpacity=".1" stroke="url(#logo-edge)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="m10.7 15.8 3.8 3.8 7-7.6" fill="none" stroke="#ffc7a8" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
