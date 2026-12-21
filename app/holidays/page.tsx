const flakes = Array.from({ length: 28 }, (_, index) => index);

export default function HolidaysPage() {
  return (
    <main className="holiday-page">
      <div className="holiday-glow" aria-hidden="true" />
      <div className="holiday-snow" aria-hidden="true">
        {flakes.map((flake) => (
          <span key={flake} className={`holiday-flake holiday-flake-${flake}`} />
        ))}
      </div>

      <article className="holiday-card">
        <div className="holiday-photo-wrap">
          {/* Native img keeps the 3:4 portrait uncropped. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="holiday-photo"
            src="/holidays/butowsky-holiday-2026.jpg"
            alt="Keaton and Megan Butowsky on their wedding day beneath a golden autumn canopy"
            width={1536}
            height={2048}
          />
          <div className="holiday-scrim" aria-hidden="true" />
          <svg
            className="holiday-arch"
            viewBox="0 0 900 280"
            role="img"
            aria-label="Wishing you warmth and joy this season. Happy Holidays."
          >
            <defs>
              <filter
                id="holiday-text-shadow"
                x="-25%"
                y="-60%"
                width="150%"
                height="220%"
                colorInterpolationFilters="sRGB"
              >
                <feGaussianBlur in="SourceAlpha" stdDeviation="8" result="softBlur" />
                <feOffset in="softBlur" dx="0" dy="2.4" result="softOffset" />
                <feFlood floodColor="#0a100c" floodOpacity="0.72" result="softFlood" />
                <feComposite in="softFlood" in2="softOffset" operator="in" result="softShadow" />
                <feGaussianBlur in="SourceAlpha" stdDeviation="1.35" result="tightBlur" />
                <feFlood floodColor="#0a100c" floodOpacity="0.95" result="tightFlood" />
                <feComposite in="tightFlood" in2="tightBlur" operator="in" result="tightShadow" />
                <feMerge>
                  <feMergeNode in="softShadow" />
                  <feMergeNode in="tightShadow" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <path
                id="holiday-eyebrow-arc"
                d="M 42 128 Q 450 50 858 128"
                fill="none"
              />
              <path
                id="holiday-headline-arc"
                d="M 70 220 Q 450 108 830 220"
                fill="none"
              />
            </defs>
            <text className="holiday-eyebrow" filter="url(#holiday-text-shadow)">
              <textPath
                href="#holiday-eyebrow-arc"
                startOffset="50%"
                textAnchor="middle"
              >
                WISHING YOU WARMTH &amp; JOY THIS SEASON
              </textPath>
            </text>
            <text className="holiday-headline" filter="url(#holiday-text-shadow)">
              <textPath
                href="#holiday-headline-arc"
                startOffset="50%"
                textAnchor="middle"
              >
                Happy Holidays
              </textPath>
            </text>
          </svg>
        </div>

        <footer className="holiday-signature">
          <p className="holiday-from">From the Butowskys</p>
          <p className="holiday-names">KEATON &amp; MEGAN · 2026</p>
        </footer>
      </article>
    </main>
  );
}
