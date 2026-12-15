import { useId } from 'react';
import type { CSSProperties } from 'react';

// An actual scalable network diagram, rebuilt from the reference's geometry.
// The logo artwork belongs to Monetunes and the named collection societies.
const societies = [
  { name: 'PRS for Music', image: 'prs-B75Pm5WP.webp', x: 60, y: 65, w: 45, h: 45 },
  { name: 'ASCAP', image: 'ascap-hZ2Cusuj.webp', x: 540, y: 65, w: 66, h: 37 },
  { name: 'GEMA', image: 'gema-10vnga7k.webp', x: 60, y: 200, w: 40, h: 45 },
  { name: 'JASRAC', image: 'jasrac-CDUNEtxe.webp', x: 540, y: 200, w: 66, h: 36 },
  { name: 'SACEM', image: 'sacem-kGnIit6a.webp', x: 60, y: 335, w: 57, h: 36 },
  { name: '200+ societies', x: 540, y: 335 },
];

export function RoyaltyNetwork() {
  const id = useId();
  const titleId = `${id}-title`;
  const logoFilterId = `${id}-logo`;
  const railGradientId = `${id}-rail`;
  const pulseGradientId = `${id}-pulse`;

  return (
    <svg viewBox="0 0 600 400" fill="none" className="block h-auto w-full" role="img" aria-labelledby={titleId}>
      <title id={titleId}>Monetunes collects royalties from PRS for Music, GEMA, SACEM, ASCAP, JASRAC, and over 200 collection societies.</title>
      <defs>
        <filter id={logoFilterId}><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" /></filter>
        <linearGradient id={railGradientId}>
          <stop stopColor="#fafafa" stopOpacity=".08" />
          <stop offset=".55" stopColor="#fafafa" stopOpacity=".21" />
          <stop offset="1" stopColor="#fafafa" stopOpacity=".13" />
        </linearGradient>
        <linearGradient id={pulseGradientId}>
          <stop stopColor="#d81035" stopOpacity="0" />
          <stop offset=".55" stopColor="#d81035" />
          <stop offset=".9" stopColor="#ff627c" />
          <stop offset="1" stopColor="#ff627c" stopOpacity=".7" />
        </linearGradient>
      </defs>
      {societies.map((society, index) => {
        const hubX = society.x < 300 ? 216 : 384;
        const hubY = 200 + (society.y - 200) * 0.44;
        const dx = hubX - society.x;
        const dy = hubY - society.y;
        const distance = Math.hypot(dx, dy);
        const nodeClearance = 59;
        const length = distance - nodeClearance;
        const originX = society.x + (dx / distance) * nodeClearance;
        const originY = society.y + (dy / distance) * nodeClearance;
        const angle = Math.atan2(dy, dx) * 180 / Math.PI;
        const clipId = `${id}-clip-${index}`;
        const pulseStyle = {
          '--rail-length': `${length}px`,
          '--pulse-delay': `${index * -800}ms`,
        } as CSSProperties;

        return (
          <g key={society.name}>
            <g transform={`translate(${originX} ${originY}) rotate(${angle})`}>
              <clipPath id={clipId}><rect y="-5" width={length} height="10" /></clipPath>
              <rect y="-0.8" width={length} height="1.6" fill={`url(#${railGradientId})`} />
              <g clipPath={`url(#${clipId})`}>
                <g className="royalty-pulse" style={pulseStyle}>
                  <rect x="-36" y="-3" width="36" height="6" rx="3" fill={`url(#${pulseGradientId})`} opacity=".23" />
                  <rect x="-34" y="-1.15" width="34" height="2.3" rx="1.15" fill={`url(#${pulseGradientId})`} />
                </g>
              </g>
            </g>
            <circle cx={society.x} cy={society.y} r="54" fill="#121212" stroke="#fafafa" strokeOpacity="0.13" strokeWidth="1.5" />
            {society.image
              ? <image href={`/brand/${society.image}`} x={society.x - society.w / 2} y={society.y - society.h / 2} width={society.w} height={society.h} preserveAspectRatio="xMidYMid meet" />
              : <text x={society.x} y={society.y + 9} fill="#d81035" textAnchor="middle" fontSize="26" fontWeight="700">200+</text>}
          </g>
        );
      })}
      <rect className="royalty-hub-halo" x="216" y="116" width="168" height="168" rx="15" stroke="#ff3257" strokeWidth="2" />
      <rect x="216" y="116" width="168" height="168" rx="15" stroke="#d81035" strokeWidth="3" opacity=".78" />
      <rect x="225" y="125" width="150" height="150" rx="10" fill="#d81035" />
      <image href="/brand/favicon-512.webp" x="262" y="162" width="76" height="76" filter={`url(#${logoFilterId})`} />
    </svg>
  );
}
