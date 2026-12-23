// Small drawings for use inside an <svg>, in place of emojis. Each is centred on 0,0
// unless it stands on the ground, where 0,0 is the middle of its base.

const INK = '#2b1a14'

/** Stands on 0,0 and faces right. About 66 wide and 60 tall. */
export function Scooter({ color = '#c8321f', box = '#ffd166' }) {
  return (
    <g>
      <rect x="-39" y="-59" width="25" height="21" rx="4" fill={box} />
      <path d="M-39 -51 h25" stroke={INK} strokeOpacity="0.25" strokeWidth="3" />
      <rect x="-32" y="-38" width="32" height="8" rx="4" fill={INK} />
      <path d="M-35 -13 C-36 -27 -26 -31 -16 -31 H-2 L4 -17 H11 L17 -44 H24 L29 -13 Z" fill={color} strokeLinejoin="round" stroke={color} strokeWidth="2" />
      <path d="M8 -51 h13 l3 9" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="26" cy="-37" r="4" fill="#fff2c2" />
      {[-22, 23].map((x) => <g key={x}><circle cx={x} cy="-9" r="9" fill={INK} /><circle cx={x} cy="-9" r="3.5" fill="#fff" /></g>)}
    </g>
  )
}

export function Handset({ size = 24, color = '#fff' }) {
  return (
    <path
      transform={`scale(${size / 24}) translate(-12 -12)`}
      fill={color}
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
    />
  )
}

export function Heart({ size = 24, color = '#ff5a4e' }) {
  return <path transform={`scale(${size / 24})`} fill={color} d="M0 10 C-15 0 -13 -11 -6 -11 C-2.5 -11 0 -8 0 -6 C0 -8 2.5 -11 6 -11 C13 -11 15 0 0 10 Z" />
}

/** A little shopfront standing on 0,0, 32 wide. */
export function Shop({ color = '#c8321f', wall = '#fff' }) {
  return (
    <g>
      <rect x="-14" y="-22" width="28" height="22" rx="2" fill={wall} />
      <rect x="2" y="-13" width="8" height="13" rx="1.5" fill={INK} />
      <rect x="-10" y="-13" width="9" height="7" rx="1.5" fill={INK} opacity="0.3" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-16 + i * 8} -28 h8 v7 a4 4 0 0 1 -8 0 Z`} fill={i % 2 ? '#fff' : color} />)}
    </g>
  )
}

/** A house standing on 0,0, 30 wide. */
export function Home({ color = '#c8321f' }) {
  return (
    <g>
      <rect x="-11" y="-16" width="22" height="16" rx="2" fill="#fff" />
      <path d="M-14 -15 L0 -27 L14 -15 Z" fill={color} stroke={color} strokeWidth="3" strokeLinejoin="round" />
      <rect x="-3.5" y="-10" width="7" height="10" rx="1.5" fill={INK} />
    </g>
  )
}
