const awnings = { cafe: '#ff8a7a', dine: '#c8321f', qsr: '#ffb703', cloud: '#2f80ff', bar: '#8f5cff' }
const signs = { cafe: 'CAFÉ', dine: 'RESTAURANT', qsr: 'TAKEAWAY', cloud: 'CLOUD KITCHEN', bar: 'BAR' }

/** A little restaurant that gets built as the visitor answers the planner. */
export default function PlanPreview({ answers, name }) {
  const needs = answers.needs || []
  const have = answers.have || []
  const has = (id) => needs.includes(id)
  const color = awnings[answers.kind] || '#d9c7b8'
  const extra = { few: 2, many: 4 }[answers.outlets] || 0
  const sign = (name.trim() || signs[answers.kind] || 'YOUR PLACE').slice(0, 18)
  const open = Boolean(answers.start)

  return (
    <svg viewBox="0 0 400 340" className="h-full w-full" role="img" aria-label="A small restaurant that fills in as you answer">
      <circle cx="320" cy="62" r="26" fill={open ? '#ffd166' : '#6b4a3c'} className="transition-colors duration-700" />

      {/* Other outlets, behind */}
      {[[8, 150], [336, 142], [48, 122], [296, 116]].slice(0, extra).map(([x, y], i) => (
        <g key={i} className="plan-pop" style={{ animationDelay: `${i * 0.08}s` }}>
          <rect x={x} y={y} width="58" height={290 - y} rx="6" fill="#7a5444" />
          <rect x={x - 3} y={y + 16} width="64" height="16" rx="5" fill={color} />
          <rect x={x + 14} y={y + 46} width="30" height="28" rx="4" fill="#ffe9b8" />
        </g>
      ))}

      {/* Building */}
      <rect x="92" y="92" width="216" height="200" rx="12" fill="#fff4e6" />
      <rect x="0" y="290" width="400" height="8" rx="4" fill="#7a5444" />

      {/* Sign */}
      <rect x="112" y="68" width="176" height="42" rx="12" fill={has('brand') ? color : '#4a2f25'} className="transition-colors duration-500" />
      <text x="200" y="96" textAnchor="middle" fontSize={sign.length > 12 ? 15 : 21} fontWeight="800" fill={has('brand') && answers.kind !== 'dine' && answers.kind !== 'bar' ? '#2b1a14' : '#fff'} style={{ fontFamily: 'var(--font-display)' }}>
        {sign}
      </text>

      {/* Awning */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${86 + i * 38} 122 h38 v26 a19 15 0 0 1 -38 0 Z`} fill={i % 2 ? '#fff' : color} stroke="#2b1a14" strokeOpacity="0.12" className="transition-colors duration-500" />
      ))}

      {/* Window and door */}
      <rect x="110" y="182" width="112" height="72" rx="8" fill={open ? '#ffe08a' : '#cdb9aa'} className="transition-colors duration-700" />
      <rect x="240" y="182" width="50" height="108" rx="8" fill="#5b3a2c" />
      <circle cx="281" cy="238" r="3.5" fill="#ffd166" />
      {open && (
        <g className="plan-pop"><rect x="246" y="200" width="38" height="18" rx="5" fill="#fff" /><text x="265" y="213" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1f6b35">OPEN</text></g>
      )}

      {has('pos') && (
        <g className="plan-pop"><rect x="122" y="208" width="42" height="30" rx="5" fill="#2b1a14" /><rect x="127" y="213" width="32" height="20" rx="2" fill="#ff8a7a" /><rect x="138" y="238" width="10" height="16" fill="#2b1a14" /></g>
      )}
      {has('calls') && (
        <g className="plan-pop"><path d="M176 190 h36 a8 8 0 0 1 8 8 v16 a8 8 0 0 1 -8 8 h-20 l-10 10 v-10 h-6 a8 8 0 0 1 -8 -8 v-16 a8 8 0 0 1 8 -8Z" fill="#12a594" /><text x="194" y="213" textAnchor="middle" fontSize="16">📞</text></g>
      )}
      {has('app') && (
        <g className="plan-pop"><rect x="28" y="206" width="48" height="84" rx="10" fill="#fff" stroke="#2b1a14" strokeWidth="5" /><rect x="36" y="222" width="32" height="26" rx="4" fill={color} /><rect x="36" y="256" width="32" height="6" rx="3" fill="#d9c7b8" /><rect x="36" y="268" width="32" height="10" rx="5" fill="#2b1a14" /></g>
      )}
      {has('riders') && <text x="348" y="288" textAnchor="middle" fontSize="54" className="plan-pop">🛵</text>}
      {has('marketing') && (
        <g className="plan-pop"><rect x="66" y="14" width="150" height="38" rx="19" fill="#ffd166" /><text x="141" y="39" textAnchor="middle" fontSize="14" fontWeight="800" fill="#3a2600">Everyone’s talking</text></g>
      )}
      {has('unsure') && <text x="200" y="50" textAnchor="middle" fontSize="40" className="plan-pop">💡</text>}
      {have.includes('photos') && <text x="140" y="280" textAnchor="middle" fontSize="22" className="plan-pop">📸</text>}
      {have.includes('listing') && <text x="170" y="280" textAnchor="middle" fontSize="22" className="plan-pop">🛍️</text>}
      {have.includes('social') && <text x="200" y="280" textAnchor="middle" fontSize="22" className="plan-pop">❤️</text>}
    </svg>
  )
}
