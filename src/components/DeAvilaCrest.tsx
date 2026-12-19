interface DeAvilaCrestProps {
  className?: string;
}

export function DeAvilaCrest({ className = 'w-full h-full' }: DeAvilaCrestProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="De-Avila Hotel Crest"
    >
      <defs>
        <radialGradient id="da-crest-bg" cx="50%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#1B2A46" />
          <stop offset="65%" stopColor="#0D1524" />
          <stop offset="100%" stopColor="#060A12" />
        </radialGradient>
        <linearGradient id="da-crest-gold" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#F3E0B5" />
          <stop offset="48%" stopColor="#C9A45C" />
          <stop offset="100%" stopColor="#8B6B2E" />
        </linearGradient>
        <linearGradient id="da-crest-sapphire" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Deep Obsidian-Slate Disc */}
      <circle cx="60" cy="60" r="60" fill="url(#da-crest-bg)" />

      {/* Outer Architectural Ring */}
      <circle
        cx="60"
        cy="60"
        r="53"
        stroke="url(#da-crest-gold)"
        strokeWidth="1.6"
        strokeOpacity="0.88"
      />
      <circle
        cx="60"
        cy="60"
        r="47.5"
        stroke="url(#da-crest-sapphire)"
        strokeWidth="0.9"
      />

      {/* Subtle Architectural Roofline Chevron Inspired by De-Avila Facade */}
      <path
        d="M36 41 L60 27 L84 41"
        stroke="url(#da-crest-gold)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="22.5" r="2.1" fill="#60A5FA" />

      {/* Refined Serif Monogram "DA" */}
      <text
        x="60"
        y="72"
        textAnchor="middle"
        fill="url(#da-crest-gold)"
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontWeight: 600,
          fontSize: '36px',
          letterSpacing: '0.04em',
        }}
      >
        DA
      </text>

      {/* Delicate Baseline Divider */}
      <line
        x1="34"
        y1="82"
        x2="86"
        y2="82"
        stroke="url(#da-crest-gold)"
        strokeWidth="0.9"
        strokeOpacity="0.7"
      />

      {/* Subtle Subtitle */}
      <text
        x="60"
        y="94"
        textAnchor="middle"
        fill="#E2E8F0"
        fillOpacity="0.88"
        style={{
          fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
          fontWeight: 500,
          fontSize: '6.8px',
          letterSpacing: '0.28em',
        }}
      >
        DE-AVILA
      </text>
    </svg>
  );
}
