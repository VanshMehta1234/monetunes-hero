import type { CSSProperties } from 'react';

// An actual scalable network diagram, rebuilt from the reference's geometry.
// The logo artwork belongs to Monetunes and the named collection societies.
const societies = [
  { name: 'PRS for Music', image: 'prs-B75Pm5WP.webp', x: 60, y: 65, w: 45, h: 45 },
  { name: 'GEMA', image: 'gema-10vnga7k.webp', x: 60, y: 200, w: 40, h: 45 },
  { name: 'SACEM', image: 'sacem-kGnIit6a.webp', x: 60, y: 335, w: 57, h: 36 },
  { name: 'ASCAP', image: 'ascap-hZ2Cusuj.webp', x: 540, y: 65, w: 66, h: 37 },
  { name: 'JASRAC', image: 'jasrac-CDUNEtxe.webp', x: 540, y: 200, w: 66, h: 36 },
  { name: '200+ societies', x: 540, y: 335 },
];

export function RoyaltyNetwork() {
  return (
    <svg viewBox="0 0 600 400" fill="none" className="block h-auto w-full" role="img" aria-labelledby="network-title">
      <title id="network-title">Monetunes collects royalties from PRS for Music, GEMA, SACEM, ASCAP, JASRAC, and over 200 collection societies.</title>
      <defs>
        <filter id="white-logo"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" /></filter>
      </defs>
      {societies.map((society, index) => {
        const isLeft = society.x < 300;
        const startX = isLeft ? 220 : 380;
        const startY = 200 + (society.y - 200) * 0.44;
        const endX = isLeft ? 114 : 486;
        const endY = society.y + (200 - society.y) * 0.18;
        return <g key={society.name}>
          <path d={`M${startX} ${startY} L${endX} ${endY}`} stroke="#fafafa" strokeOpacity="0.17" strokeWidth="1.5" />
          <circle r="2" fill="#d81035" className="royalty-particle" style={{ '--flow-delay': `${index * -0.7}s`, '--flow-x': `${startX - endX}px`, '--flow-y': `${startY - endY}px` } as CSSProperties} cx={endX} cy={endY} />
          <circle cx={society.x} cy={society.y} r="54" fill="#121212" stroke="#fafafa" strokeOpacity="0.13" strokeWidth="1.5" />
          {society.image
            ? <image href={`/brand/${society.image}`} x={society.x - society.w / 2} y={society.y - society.h / 2} width={society.w} height={society.h} preserveAspectRatio="xMidYMid meet" />
            : <text x={society.x} y={society.y + 9} fill="#d81035" textAnchor="middle" fontSize="26" fontWeight="700">200+</text>}
        </g>;
      })}
      <rect x="216" y="116" width="168" height="168" rx="15" stroke="#d81035" strokeWidth="3" />
      <rect x="225" y="125" width="150" height="150" rx="10" fill="#d81035" />
      <image href="/brand/favicon-512.webp" x="262" y="162" width="76" height="76" filter="url(#white-logo)" />
    </svg>
  );
}
