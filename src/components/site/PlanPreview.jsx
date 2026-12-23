import { Handset, Heart, Scooter } from './Icons'

const awnings = { cafe: '#ff8a7a', dine: '#c8321f', qsr: '#ffb703', cloud: '#2f80ff', bar: '#8f5cff' }
const signs = { cafe: 'CAFÉ', dine: 'RESTAURANT', qsr: 'TAKEAWAY', cloud: 'CLOUD KITCHEN', bar: 'BAR' }

// Little plaques on the wall for what they already have, drawn in a 20×20 frame.
const plaques = {
  photos: <><path d="M4 7 h3 l1.5 -2 h3 l1.5 2 h3 v8 h-12 Z" /><circle cx="10" cy="11" r="2.2" /></>,
  listing: <><path d="M5 8 h10 l1 8 h-12 Z" /><path d="M7.5 8 a2.5 3 0 0 1 5 0" /></>,
  social: <path d="M4 5 h12 v8 h-6 l-3 3 v-3 h-3 Z" />,
  logo: <path d="M10 4 l2 4 4 .5 -3 3 .8 4.5 -3.8 -2 -3.8 2 .8 -4.5 -3 -3 4 -.5 Z" />,
  pos: <><rect x="4" y="4" width="12" height="8" rx="1" /><path d="M10 12 v4 M7 16 h6" /></>,
}

/** Someone strolling along the pavement. */
function Guest({ color, delay, back }) {
  return (
    <g className={back ? 'pv-walk pv-walk-back' : 'pv-walk'} style={{ animationDelay: `${delay}s` }}>
      <g className="pv-bob">
        <rect x="-8" y="252" width="16" height="30" rx="8" fill={color} />
        <circle cx="0" cy="244" r="9" fill="#ffd9b8" />
        <path d="M-4 280 V291 M4 280 V291" stroke="#ffd9b8" strokeWidth="4" strokeLinecap="round" />
      </g>
    </g>
  )
}

/** A little restaurant that gets built, and gets busier, as the visitor answers. */
export default function PlanPreview({ answers, name }) {
  const needs = answers.needs || []
  const have = answers.have || []
  const has = (id) => needs.includes(id)
  const kind = answers.kind
  const color = awnings[kind] || '#d9c7b8'
  const extra = { few: 2, many: 4 }[answers.outlets] || 0
  const sign = (name.trim() || signs[kind] || 'YOUR PLACE').slice(0, 18)
  const open = Boolean(answers.start)
  const darkSign = !has('brand') || kind === 'dine' || kind === 'bar'

  return (
    <svg viewBox="0 0 400 340" className="h-full w-full" role="img" aria-label="A small restaurant that fills in as you answer">
      {/* Sky */}
      <g className="pv-cloud"><path d="M0 70 a12 12 0 0 1 12 -12 a17 17 0 0 1 32 -3 a13 13 0 0 1 10 15 Z" fill="#fff" opacity="0.14" /></g>
      <g className="pv-cloud pv-cloud-slow"><path d="M0 34 a10 10 0 0 1 10 -10 a14 14 0 0 1 26 -3 a11 11 0 0 1 9 13 Z" fill="#fff" opacity="0.1" /></g>
      <g className="transition-transform duration-1000 ease-out" style={{ transform: open ? 'translateY(0)' : 'translateY(38px)' }}>
        {open && (
          <g className="pv-spin" stroke="#ffd166" strokeWidth="4" strokeLinecap="round">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <path key={a} d="M334 24 V15" transform={`rotate(${a} 334 58)`} />
            ))}
          </g>
        )}
        <circle cx="334" cy="58" r="24" fill={open ? '#ffd166' : '#6b4a3c'} className="transition-colors duration-700" />
      </g>

      {/* Other outlets, behind */}
      {[[8, 150], [336, 142], [48, 122], [296, 116]].slice(0, extra).map(([x, y], i) => (
        <g key={i} className="plan-pop" style={{ animationDelay: `${i * 0.08}s` }}>
          <rect x={x} y={y} width="58" height={290 - y} rx="6" fill="#7a5444" />
          <rect x={x - 3} y={y + 16} width="64" height="16" rx="5" fill={color} />
          <rect x={x + 14} y={y + 46} width="30" height="28" rx="4" fill="#ffe9b8" className={open ? 'pv-glow' : ''} />
        </g>
      ))}

      {/* Chimney smoke once the kitchen is running */}
      <rect x="262" y="66" width="22" height="34" rx="4" fill="#7a5444" />
      {(has('pos') || open) && [0, 1, 2].map((i) => (
        <circle key={i} cx="273" cy="60" r="7" fill="#fff" className="pv-smoke" style={{ animationDelay: `${i * 0.9}s` }} />
      ))}

      {/* Building */}
      <rect x="92" y="92" width="216" height="200" rx="12" fill="#fff4e6" />
      <rect x="0" y="290" width="400" height="8" rx="4" fill="#7a5444" />

      {/* Sign */}
      <g key={`sign-${kind}-${has('brand')}`} className="pv-swing">
        <rect x="112" y="68" width="146" height="42" rx="12" fill={has('brand') ? color : '#4a2f25'} />
        <text x="185" y="95" textAnchor="middle" fontSize={sign.length > 12 ? 13 : 19} fontWeight="800" fill={darkSign ? '#fff' : '#2b1a14'} style={{ fontFamily: 'var(--font-display)' }}>
          {sign}
        </text>
        {has('brand') && [0, 1, 2, 3, 4, 5, 6].map((i) => (
          <circle key={i} cx={122 + i * 21} cy="66" r="4" fill="#ffd166" className="pv-bulb" style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
      </g>

      {/* Awning unrolls again when the kind of place changes */}
      <g key={`awning-${kind}`}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${86 + i * 38} 122 h38 v26 a19 15 0 0 1 -38 0 Z`} fill={i % 2 ? '#fff' : color} stroke="#2b1a14" strokeOpacity="0.12" className="pv-unroll" style={{ animationDelay: `${i * 0.05}s` }} />
        ))}
      </g>

      {/* Window and door */}
      <rect x="110" y="182" width="112" height="72" rx="8" fill={open ? '#ffe08a' : '#cdb9aa'} className={`transition-colors duration-700 ${open ? 'pv-glow' : ''}`} />
      <rect x="240" y="182" width="50" height="108" rx="8" fill="#2b1a14" />
      <rect x="240" y="182" width="50" height="108" rx="8" fill="#5b3a2c" className="pv-door" style={{ transform: open ? 'scaleX(0.35)' : 'scaleX(1)' }} />
      {open && (
        <g className="plan-pop"><rect x="246" y="160" width="38" height="18" rx="5" fill="#1f6b35" /><text x="265" y="173" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">OPEN</text></g>
      )}

      {has('pos') && (
        <g className="plan-pop">
          <rect x="118" y="208" width="42" height="30" rx="5" fill="#2b1a14" /><rect x="123" y="213" width="32" height="20" rx="2" fill="#ff8a7a" /><rect x="134" y="238" width="10" height="16" fill="#2b1a14" />
          <path d="M127 219 h20 M127 226 h13" stroke="#2b1a14" strokeWidth="3" strokeLinecap="round" className="pv-blink" />
        </g>
      )}
      {has('calls') && (
        <g className="plan-pop">
          <path d="M166 188 h30 a8 8 0 0 1 8 8 v14 a8 8 0 0 1 -8 8 h-16 l-9 9 v-9 h-5 a8 8 0 0 1 -8 -8 v-14 a8 8 0 0 1 8 -8Z" fill="#12a594" />
          <g className="pv-ring"><g transform="translate(181 203)"><Handset size={16} /></g></g>
        </g>
      )}
      {has('app') && (
        <g className="plan-pop">
          <rect x="24" y="206" width="48" height="84" rx="10" fill="#fff" stroke="#2b1a14" strokeWidth="5" /><rect x="32" y="222" width="32" height="26" rx="4" fill={color} />
          <rect x="32" y="256" width="32" height="6" rx="3" fill="#d9c7b8" /><rect x="32" y="268" width="32" height="10" rx="5" fill="#1f6b35" className="pv-blink" />
          <g className="pv-ping"><circle cx="70" cy="206" r="10" fill="#c8321f" /><text x="70" y="210" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">1</text></g>
        </g>
      )}
      {has('marketing') && (
        <g className="plan-pop">
          <g className="pv-sway"><rect x="58" y="12" width="150" height="38" rx="19" fill="#ffd166" /><text x="133" y="36" textAnchor="middle" fontSize="14" fontWeight="800" fill="#3a2600">Everyone’s talking</text></g>
          {[0, 1, 2].map((i) => <g key={i} className="pv-heart" style={{ animationDelay: `${i * 0.8}s` }}><g transform={`translate(${44 + i * 16} 145)`}><Heart size={16} /></g></g>)}
        </g>
      )}
      {has('unsure') && (
        <g className="pv-glow"><circle cx="185" cy="38" r="20" fill="#ffd166" /><text x="185" y="46" textAnchor="middle" fontSize="24" fontWeight="800" fill="#3a2600">?</text></g>
      )}
      {['photos', 'listing', 'social', 'logo', 'pos'].filter((x) => have.includes(x)).map((x, i) => (
        <g key={x} className="plan-pop"><g transform={`translate(${107 + i * 25} 261)`} fill="none" stroke="#2b1a14" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="21" height="21" rx="5" fill="#ffd166" stroke="none" />{plaques[x]}</g></g>
      ))}

      {/* Street life */}
      {(has('marketing') || open) && <Guest color="#ff8a7a" delay={-1} />}
      {has('marketing') && <Guest color="#a9d4ff" delay={-4} back />}
      {has('marketing') && open && <Guest color="#c6efa8" delay={-6} />}
      {has('riders') && (
        <g className="pv-ride"><g className="pv-bob"><g transform="translate(0 290) scale(0.85)"><Scooter /></g><path d="M-42 268 h-14 M-42 280 h-22" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" /></g></g>
      )}
    </svg>
  )
}
