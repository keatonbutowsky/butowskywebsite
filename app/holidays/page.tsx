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
              <path
                id="holiday-eyebrow-arc"
                d="M 64 122 Q 450 46 836 122"
                fill="none"
              />
              <path
                id="holiday-headline-arc"
                d="M 78 216 Q 450 112 822 216"
                fill="none"
              />
            </defs>
            <text className="holiday-eyebrow">
              <textPath
                href="#holiday-eyebrow-arc"
                startOffset="50%"
                textAnchor="middle"
              >
                WISHING YOU WARMTH &amp; JOY THIS SEASON
              </textPath>
            </text>
            <text className="holiday-headline">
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
