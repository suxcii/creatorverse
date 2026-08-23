export function PetalFlower({ size = 80, color = '#7c5cbf', opacity = 0.7 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ opacity }}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <ellipse
          key={i}
          cx={50 + 22 * Math.cos((angle * Math.PI) / 180)}
          cy={50 + 22 * Math.sin((angle * Math.PI) / 180)}
          rx={10}
          ry={16}
          transform={`rotate(${angle}, ${50 + 22 * Math.cos((angle * Math.PI) / 180)}, ${50 + 22 * Math.sin((angle * Math.PI) / 180)})`}
          stroke={color}
          strokeWidth={2.5}
          fill={color}
          fillOpacity={0.15}
        />
      ))}
      <circle cx={50} cy={50} r={8} fill={color} fillOpacity={0.4} stroke={color} strokeWidth={2} />
    </svg>
  )
}

export function LeafSprig({ size = 60, color = '#3db8b0', opacity = 0.65 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ opacity }}>
      <path d="M40 70 Q20 50 25 30 Q30 10 40 15 Q50 10 55 30 Q60 50 40 70Z" stroke={color} strokeWidth={2.5} fill={color} fillOpacity={0.12} />
      <line x1="40" y1="70" x2="40" y2="20" stroke={color} strokeWidth={1.5} />
      <path d="M40 50 Q30 45 28 38" stroke={color} strokeWidth={1.5} />
      <path d="M40 45 Q50 40 52 33" stroke={color} strokeWidth={1.5} />
    </svg>
  )
}

export function TinyPetal({ size = 20, color = '#7c5cbf', opacity = 0.5 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ opacity }}>
      <ellipse cx={12} cy={12} rx={5} ry={9} stroke={color} strokeWidth={2} fill={color} fillOpacity={0.2} />
    </svg>
  )
}

export function DaisySmall({ size = 50, color = '#e0479e', opacity = 0.8 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" style={{ opacity }}>
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <ellipse
          key={i}
          cx={30 + 16 * Math.cos((angle * Math.PI) / 180)}
          cy={30 + 16 * Math.sin((angle * Math.PI) / 180)}
          rx={6}
          ry={11}
          transform={`rotate(${angle}, ${30 + 16 * Math.cos((angle * Math.PI) / 180)}, ${30 + 16 * Math.sin((angle * Math.PI) / 180)})`}
          stroke={color}
          strokeWidth={2}
          fill={color}
          fillOpacity={0.2}
        />
      ))}
      <circle cx={30} cy={30} r={6} fill={color} fillOpacity={0.6} stroke={color} strokeWidth={1.5} />
    </svg>
  )
}

export function Swirl({ size = 40, color = '#7c5cbf', opacity = 0.4 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 50 50" fill="none" style={{ opacity }}>
      <path d="M25 42 C10 42 8 30 15 22 C22 14 35 18 35 25 C35 32 28 36 22 32 C16 28 18 20 24 20" stroke={color} strokeWidth={2.5} strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function BranchLeaf({ size = 70, color = '#3db8b0', opacity = 0.6 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 90 60" fill="none" style={{ opacity }}>
      <path d="M10 50 Q30 20 80 10" stroke={color} strokeWidth={2.5} strokeLinecap="round" />
      {[[25, 38], [40, 28], [55, 20], [68, 15]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y - 8} rx={7} ry={11} transform={`rotate(-30, ${x}, ${y - 8})`} stroke={color} strokeWidth={1.8} fill={color} fillOpacity={0.12} />
      ))}
    </svg>
  )
}
