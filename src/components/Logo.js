/**
 * Souldja Barber Logo - SVG desenhada à mão.
 * Composição: hexágono dourado + tesouras minimalistas + monograma "SB"
 */
export default function Logo({ size = 80, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Souldja Barber"
    >
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E2C48A" />
          <stop offset="50%" stopColor="#C9A96E" />
          <stop offset="100%" stopColor="#A07840" />
        </linearGradient>
        <linearGradient id="goldShine" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F4D9A6" />
          <stop offset="100%" stopColor="#A07840" />
        </linearGradient>
      </defs>

      {/* Outer hexagon — frame */}
      <polygon
        points="60,8 104,34 104,86 60,112 16,86 16,34"
        fill="none"
        stroke="url(#goldGrad)"
        strokeWidth="2.5"
      />

      {/* Inner hexagon — depth */}
      <polygon
        points="60,18 96,38 96,82 60,102 24,82 24,38"
        fill="none"
        stroke="url(#goldGrad)"
        strokeWidth="0.8"
        opacity="0.4"
      />

      {/* Scissors — left blade */}
      <g stroke="url(#goldShine)" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <line x1="42" y1="42" x2="68" y2="65" />
        <line x1="42" y1="78" x2="68" y2="55" />
      </g>

      {/* Scissor handles (circles) */}
      <circle cx="40" cy="42" r="4" fill="none" stroke="url(#goldShine)" strokeWidth="2" />
      <circle cx="40" cy="78" r="4" fill="none" stroke="url(#goldShine)" strokeWidth="2" />

      {/* Pivot dot */}
      <circle cx="62" cy="60" r="1.8" fill="url(#goldShine)" />

      {/* Monogram "SB" subtle */}
      <text
        x="60"
        y="98"
        textAnchor="middle"
        fontSize="9"
        fontWeight="800"
        fontFamily="var(--font-montserrat), sans-serif"
        letterSpacing="2"
        fill="url(#goldGrad)"
      >
        SOULDJA
      </text>
    </svg>
  );
}
