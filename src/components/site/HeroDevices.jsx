// The screens in the hero scene and the services menu, drawn as real product UI with sample data.
// Each stands on 0,0 (the middle of its base) and is drawn upwards.

const INK = '#1d1310'
const MUTE = '#8b7a72'
const LINE = '#eee3da'
const RED = '#c8321f'
const TEAL = '#12a594'

const photo = (id, w, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w * 3}&h=${h * 3}&q=70`
const food = {
  pizza: '1565299624946-b28f40a0ae38',
  burger: '1568901346375-23c9450c58cd',
  pasta: '1621996346565-e3dbc646d9a9',
  coffee: '1461023058943-07fcbe16d735',
  cake: '1571877227200-a0d98ea607e9',
  room: '1517248135467-4c7edcad34c4',
}

const T = ({ x, y, s = 9, w = 500, c = INK, a = 'start', children }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a}>{children}</text>
)

/** A photo with rounded corners. `id` must be unique on the page. */
function Photo({ id, src, x, y, w, h, r = 5 }) {
  return (
    <>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={r} /></clipPath>
      <rect x={x} y={y} width={w} height={h} rx={r} fill="#d8c8bb" />
      <image href={photo(food[src], w, h)} x={x} y={y} width={w} height={h} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${id})`} />
    </>
  )
}

/** A device body with a visible edge, so it has some depth. */
function Body({ x, y, w, h, r }) {
  return (
    <>
      <rect x={x + 4} y={y + 4} width={w} height={h} rx={r} fill="#0b0706" />
      <rect x={x} y={y} width={w} height={h} rx={r} fill="url(#hw-metal)" />
      <rect x={x + 0.75} y={y + 0.75} width={w - 1.5} height={h - 1.5} rx={r - 0.75} fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.5" />
    </>
  )
}

/** Shared gradients. */
export function DeviceDefs() {
  return (
    <>
      <linearGradient id="hw-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4b3f3a" /><stop offset="0.35" stopColor="#1f1614" /><stop offset="1" stopColor="#0f0a09" /></linearGradient>
      <linearGradient id="hw-stand" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8d817b" /><stop offset="0.5" stopColor="#d9d1cc" /><stop offset="1" stopColor="#7a6e68" /></linearGradient>
      <linearGradient id="hw-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={RED} stopOpacity="0.35" /><stop offset="1" stopColor={RED} stopOpacity="0" /></linearGradient>
      <linearGradient id="hw-shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#120806" stopOpacity="0.85" /><stop offset="1" stopColor="#120806" stopOpacity="0.15" /></linearGradient>
      <linearGradient id="hw-glare" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="0.4" stopColor="#fff" stopOpacity="0" /></linearGradient>
    </>
  )
}

export function PosArt() {
  const dishes = [['pizza', 'Paneer pizza', '₹320'], ['pasta', 'Pesto pasta', '₹290'], ['burger', 'Smash burger', '₹240'], ['coffee', 'Cold coffee', '₹150']]
  return (
    <g>
      <ellipse cx="2" cy="-3" rx="46" ry="9" fill="#0b0706" /><ellipse cx="0" cy="-6" rx="46" ry="9" fill="url(#hw-stand)" />
      <path d="M-13 -30 h26 l4 23 h-34 Z" fill="url(#hw-stand)" />
      <Body x={-106} y={-168} w={212} h={144} r={11} />
      <rect x="-99" y="-161" width="198" height="130" rx="6" fill="#f7f1ec" />
      <path d="M-99 -155 a6 6 0 0 1 6 -6 h186 a6 6 0 0 1 6 6 v13 h-198 Z" fill="#33211c" />
      <T x={-92} y={-148} s={9} w={700} c="#fff">Table 6</T><T x={-56} y={-148} s={8.5} c="#d8c6bd">Dine-in, 2 guests</T><T x={92} y={-148} s={8.5} c="#d8c6bd" a="end">8:42 pm</T>
      {dishes.map(([id, name, price], i) => {
        const x = -93 + (i % 2) * 56
        const y = -136 + Math.floor(i / 2) * 51
        return (
          <g key={id}>
            <rect x={x} y={y} width="52" height="47" rx="5" fill="#fff" stroke={LINE} />
            <Photo id={`pos-${id}`} src={id} x={x + 2} y={y + 2} w={48} h={23} r={4} />
            <T x={x + 4} y={y + 34} s={7} w={600}>{name}</T><T x={x + 4} y={y + 43} s={7} c={MUTE}>{price}</T>
          </g>
        )
      })}
      <rect x="21" y="-136" width="72" height="98" rx="5" fill="#fff" stroke={LINE} />
      <T x={27} y={-125} s={8.5} w={700}>Bill 1048</T>
      {[['Paneer pizza', '320'], ['Coffee x2', '300'], ['GST 5%', '31']].map(([l, v], i) => (
        <g key={l}><T x={27} y={-111 + i * 12} s={7} c={i === 2 ? MUTE : INK}>{l}</T><T x={87} y={-111 + i * 12} s={7} a="end" c={i === 2 ? MUTE : INK}>{v}</T></g>
      ))}
      <path d="M27 -81 H87" stroke="#cdbdb2" strokeDasharray="2 2" />
      <T x={27} y={-69} s={9} w={800}>Total</T><T x={87} y={-69} s={9.5} w={800} a="end">₹651</T>
      <g className="sc-btn"><rect x="26" y="-60" width="62" height="17" rx="5" fill={RED} /><T x={57} y={-48.5} s={8.5} w={700} c="#fff" a="middle">Charge ₹651</T></g>
      <path d="M-99 -155 a6 6 0 0 1 6 -6 h120 l-70 130 h-50 a6 6 0 0 1 -6 -6 Z" fill="url(#hw-glare)" />
    </g>
  )
}

export function KitchenArt() {
  const tickets = [
    ['#1046', '09:20', '#d9480f', ['2 Veg momos', '1 Pesto pasta', '1 Tiramisu'], 'Late', 1],
    ['#1048', '03:12', '#e09f1f', ['1 Paneer pizza', '2 Cold coffee'], 'Cooking', 0.55],
    ['#1049', '00:40', '#2f9e6e', ['1 Smash burger', 'No onion'], 'New', 0.15],
  ]
  return (
    <g>
      <path d="M-62 -12 l-7 12 M62 -12 l7 12" stroke="url(#hw-stand)" strokeWidth="7" strokeLinecap="round" />
      <Body x={-108} y={-134} w={216} h={124} r={10} />
      <rect x="-101" y="-127" width="202" height="110" rx="5" fill="#241917" />
      <T x={-94} y={-114} s={9} w={700} c="#fff">Kitchen</T><T x={94} y={-114} s={8} c="#cbb8ae" a="end">3 open orders</T>
      {tickets.map(([no, time, color, lines, state, done], i) => {
        const x = -95 + i * 64.5
        return (
          <g key={no}>
            <rect x={x} y="-107" width="61" height="84" rx="4" fill="#fffaf5" />
            <path d={`M${x} -103 a4 4 0 0 1 4 -4 h53 a4 4 0 0 1 4 4 v11 h-61 Z`} fill={color} />
            <T x={x + 5} y={-96} s={7.4} w={800} c="#fff">{no}</T><T x={x + 56} y={-96} s={6.8} w={600} c="#fff" a="end">{time}</T>
            {lines.map((l, j) => <T key={l} x={x + 5} y={-80 + j * 11} s={6.7} w={l.startsWith('No ') ? 700 : 500} c={l.startsWith('No ') ? RED : INK}>{l}</T>)}
            <T x={x + 5} y={-37} s={7} w={700} c={color}>{state}</T>
            <rect x={x + 5} y="-32" width="51" height="4" rx="2" fill={LINE} />
            <rect className="sc-fill" x={x + 5} y="-32" width={51 * done} height="4" rx="2" fill={color} />
          </g>
        )
      })}
      <path d="M-101 -122 a5 5 0 0 1 5 -5 h110 l-60 110 h-50 a5 5 0 0 1 -5 -5 Z" fill="url(#hw-glare)" />
    </g>
  )
}

export function AppArt() {
  const rows = [['pizza', 'Paneer pizza', '₹320'], ['burger', 'Smash burger', '₹240'], ['cake', 'Tiramisu', '₹210']]
  return (
    <g>
      <Body x={-56} y={-222} w={112} h={222} r={20} />
      <clipPath id="app-screen"><rect x="-51" y="-217" width="102" height="212" rx="15.5" /></clipPath>
      <g clipPath="url(#app-screen)">
        <rect x="-51" y="-217" width="102" height="212" fill="#fff" />
        <image href={photo(food.room, 102, 66)} x="-51" y="-217" width="102" height="66" preserveAspectRatio="xMidYMid slice" />
        <rect x="-51" y="-217" width="102" height="66" fill="#120806" opacity="0.35" />
      </g>
      <rect x="-15" y="-213" width="30" height="8" rx="4" fill="#0b0706" />
      <rect x="-45" y="-162" width="90" height="31" rx="8" fill="#fff" stroke={LINE} />
      <T x={-38} y={-149} s={10} w={800}>Your Café</T><T x={-38} y={-138} s={7} c={MUTE}>Open now, 25 min</T>
      {rows.map(([id, name, price], i) => {
        const y = -124 + i * 31
        return (
          <g key={id}>
            <Photo id={`app-${id}`} src={id} x={-44} y={y} w={26} h={26} r={6} />
            <T x={-13} y={y + 11} s={7.8} w={700}>{name}</T><T x={-13} y={y + 21} s={7.5} c={MUTE}>{price}</T>
            <rect x="32" y={y + 13} width="12" height="12" rx="4" fill="#fde4df" /><path d={`M38 ${y + 16} v6 M35 ${y + 19} h6`} stroke={RED} strokeWidth="1.6" strokeLinecap="round" />
          </g>
        )
      })}
      <g className="sc-btn"><rect x="-44" y="-29" width="88" height="17" rx="6" fill={RED} /><T x={-38} y={-17.5} s={7.5} c="#fff">2 items</T><T x={38} y={-17.5} s={8} w={700} c="#fff" a="end">Order ₹560</T></g>
      <path d="M-51 -201 a16 16 0 0 1 16 -16 h52 l-68 120 Z" fill="url(#hw-glare)" />
    </g>
  )
}

export function SiteArt() {
  return (
    <g>
      <path d="M-104 -10 h208 l10 7 a4 4 0 0 1 -4 3 h-220 a4 4 0 0 1 -4 -3 Z" fill="url(#hw-stand)" /><path d="M-22 -10 h44 l-3 4 h-38 Z" fill="#7a6e68" />
      <Body x={-94} y={-134} w={188} h={124} r={9} />
      <rect x="-88" y="-128" width="176" height="111" rx="4" fill="#fff" />
      <path d="M-88 -124 a4 4 0 0 1 4 -4 h168 a4 4 0 0 1 4 4 v10 h-176 Z" fill="#efe6df" />
      {['#ff5f57', '#febc2e', '#28c840'].map((c, i) => <circle key={c} cx={-80 + i * 8} cy="-121" r="2.4" fill={c} />)}
      <rect x="-44" y="-125.5" width="88" height="9" rx="4.5" fill="#fff" /><T x={0} y={-118.5} s={6.8} c={MUTE} a="middle">yourcafe.in</T>
      <image href={photo(food.pizza, 176, 60)} x="-88" y="-114" width="176" height="58" preserveAspectRatio="xMidYMid slice" />
      <rect x="-88" y="-114" width="176" height="58" fill="url(#hw-shade)" />
      <T x={-78} y={-95} s={13} w={800} c="#fff">Wood-fired,</T><T x={-78} y={-81} s={13} w={800} c="#fff">every night.</T>
      <g className="sc-btn"><rect x="-78" y="-75" width="52" height="13" rx="6.5" fill={RED} /><T x={-52} y={-66} s={7} w={700} c="#fff" a="middle">Order online</T></g>
      {['pasta', 'burger', 'cake'].map((id, i) => (
        <g key={id}>
          <Photo id={`site-${id}`} src={id} x={-80 + i * 55} y={-51} w={50} h={21} r={4} />
          <T x={-80 + i * 55} y={-21.5} s={6.8} w={600}>{['Pasta', 'Burgers', 'Desserts'][i]}</T>
        </g>
      ))}
      <path d="M-88 -124 a4 4 0 0 1 4 -4 h100 l-60 111 h-40 a4 4 0 0 1 -4 -4 Z" fill="url(#hw-glare)" />
    </g>
  )
}

export function ReportsArt() {
  const line = 'M-82 -46 C-70 -50 -64 -58 -52 -60 S-32 -44 -20 -46 S0 -74 14 -78 S36 -66 48 -72 S70 -92 82 -94'
  return (
    <g>
      <rect x="-91" y="-131" width="190" height="131" rx="14" fill="#0b0706" opacity="0.35" />
      <rect x="-95" y="-135" width="190" height="131" rx="14" fill="#fff" />
      <T x={-82} y={-117} s={8.5} c={MUTE}>Sales today</T><T x={-82} y={-100} s={16} w={800}>₹48,250</T>
      <T x={82} y={-117} s={8} c={MUTE} a="end">112 orders</T>
      {[-90, -68, -46].map((y) => <path key={y} d={`M-82 ${y + 6} H82`} stroke={LINE} />)}
      <path d={`${line} V-36 H-82 Z`} fill="url(#hw-area)" />
      <path className="sc-draw" d={line} pathLength="1" fill="none" stroke={RED} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="82" cy="-94" r="4" fill="#fff" stroke={RED} strokeWidth="2.5" />
      {['11 am', '2 pm', '5 pm', '8 pm'].map((t, i) => <T key={t} x={-82 + i * 54.7} y={-27} s={6.8} c={MUTE} a={i === 0 ? 'start' : i === 3 ? 'end' : 'middle'}>{t}</T>)}
      {[['Dine-in', INK], ['Own app', RED], ['Phone', TEAL]].map(([l, c], i) => <g key={l}><rect x={-82 + i * 56} y="-19" width="7" height="7" rx="2" fill={c} /><T x={-72 + i * 56} y={-12.5} s={7.5}>{l}</T></g>)}
    </g>
  )
}

export function RidersArt() {
  const route = 'M-58 -58 L-34 -72 L-20 -48 L14 -68 L30 -104 L56 -118'
  return (
    <g>
      <rect x="-76" y="-151" width="160" height="151" rx="14" fill="#0b0706" opacity="0.35" />
      <clipPath id="map-clip"><rect x="-80" y="-155" width="160" height="151" rx="14" /></clipPath>
      <g clipPath="url(#map-clip)">
        <rect x="-80" y="-155" width="160" height="151" fill="#ebe6df" />
        <path d="M-80 -140 L-44 -155 H-80 Z M34 -52 L80 -78 V-40 H40 Z" fill="#c9e2c2" />
        <path d="M-12 -155 L4 -122 L-28 -106 L-44 -134 Z" fill="#dcd4cb" /><path d="M38 -92 L70 -108 L80 -90 L50 -74 Z" fill="#dcd4cb" />
        <path d="M80 -150 C62 -142 70 -128 80 -126 Z" fill="#b5d8ee" />
        <g stroke="#fff" fill="none" strokeLinecap="round"><path strokeWidth="7" d="M-90 -40 L-20 -80 L4 -130 L0 -160 M-60 -150 L-4 -40 M-10 -56 L90 -114 M10 -150 L52 -36" /><path strokeWidth="3.5" d="M-90 -100 L-30 -128 M-80 -70 L-52 -34 M40 -150 L80 -134" /></g>
        <path d={route} fill="none" stroke="#7fb3ff" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        <path className="sc-draw" d={route} pathLength="1" fill="none" stroke="#1f6feb" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="-20" cy="-48" r="13" fill="#1f6feb" opacity="0.2" className="sc-pulse" />
        <rect x="-80" y="-42" width="160" height="38" fill="#fff" />
      </g>
      <circle cx="-20" cy="-48" r="7" fill="#1f6feb" stroke="#fff" strokeWidth="2.5" />
      <path d="M56 -118 c-6 -8 -10 -12 -10 -18 a10 10 0 0 1 20 0 c0 6 -4 10 -10 18 Z" fill={RED} /><circle cx="56" cy="-136" r="3.5" fill="#fff" />
      <circle cx="-63" cy="-23" r="10" fill="#33211c" /><T x={-63} y={-20} s={8.5} w={700} c="#fff" a="middle">A</T>
      <T x={-48} y={-25} s={9} w={800}>Arjun, 12 min away</T><T x={-48} y={-14} s={7.5} c={MUTE}>Order #1048, on the way</T>
    </g>
  )
}

export function CallsArt() {
  const wave = [6, 12, 20, 13, 25, 16, 9, 21, 28, 17, 10, 23, 14, 26, 18, 8, 15, 22, 11, 6]
  return (
    <g>
      <rect x="-101" y="-93" width="210" height="93" rx="16" fill="#0b0706" opacity="0.4" />
      <rect x="-105" y="-97" width="210" height="93" rx="16" fill="#1f1614" stroke="#fff" strokeOpacity="0.16" strokeWidth="1.5" />
      <circle cx="-82" cy="-74" r="13" fill={TEAL} />
      <path transform="translate(-89 -81) scale(.6)" fill="#fff" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
      <T x={-62} y={-77} s={10} w={700} c="#fff">AI is on the call</T><T x={-62} y={-65} s={8} c="#cbb8ae">Taking an order</T><T x={92} y={-77} s={9} w={600} c="#6fd8cb" a="end">00:24</T>
      {wave.map((h, i) => <rect key={i} className="sc-wave" style={{ animationDelay: `${i * -0.11}s` }} x={16 + i * 3.9} y={-56 - h / 4} width="2.2" height={h / 2} rx="1.1" fill={TEAL} />)}
      <rect x="-93" y="-43" width="186" height="28" rx="8" fill="#fff" fillOpacity="0.09" />
      <T x={-84} y={-25.5} s={9} c="#fff">“Two paneer pizzas, please.”</T>
    </g>
  )
}

export function SignageArt() {
  const rows = [['pizza', 'Paneer pizza', '₹320'], ['pasta', 'Pesto pasta', '₹290'], ['burger', 'Smash burger', '₹240']]
  return (
    <g>
      <path d="M-5 -26 h10 v20 h-10 Z" fill="url(#hw-stand)" /><ellipse cx="0" cy="-5" rx="40" ry="6" fill="url(#hw-stand)" />
      <Body x={-112} y={-146} w={224} h={126} r={8} />
      <rect x="-106" y="-140" width="212" height="114" rx="3" fill="#241917" />
      <Photo id="sign-hero" src="pizza" x={-106} y={-140} w={84} h={114} r={3} />
      <T x={-10} y={-119} s={14} w={700} c="#fff">Lunch</T><T x={96} y={-119} s={8} c="#cbb8ae" a="end">12 to 4 pm</T>
      {rows.map(([id, name, price], i) => (
        <g key={id}><path d={`M-10 ${-107 + i * 25} H96`} stroke="#fff" strokeOpacity="0.16" /><T x={-10} y={-91 + i * 25} s={9.5} w={600} c="#fff">{name}</T><T x={96} y={-91 + i * 25} s={9.5} c="#fff" a="end">{price}</T></g>
      ))}
    </g>
  )
}

export function LoyaltyArt() {
  return (
    <g>
      <rect x="-93" y="-131" width="194" height="123" rx="13" fill="#0b0706" opacity="0.25" />
      <rect x="-97" y="-135" width="194" height="123" rx="13" fill="url(#hw-metal)" />
      <T x={-82} y={-114} s={11} w={700} c="#fff">Your Café</T><T x={82} y={-114} s={8.5} c="#d8c6bd" a="end">Member card</T>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${-71 + i * 28.5} -78)`}>
          <circle r="11" fill={i < 4 ? RED : 'none'} stroke="#fff" strokeOpacity={i < 4 ? 0 : 0.4} strokeWidth="1.5" />
          {i < 4 && <path d="M-4.5 0.5 l3 3 l6 -6.5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
        </g>
      ))}
      <T x={-82} y={-44} s={10} w={600} c="#fff">2 more visits for a free dessert</T><T x={-82} y={-28} s={8.5} c="#d8c6bd">340 points</T>
    </g>
  )
}

export function MarketingArt() {
  const bars = [['Google', 0.92, '1,240'], ['Instagram', 0.66, '860'], ['WhatsApp', 0.8, '1,050']]
  return (
    <g>
      <rect x="-93" y="-139" width="194" height="131" rx="13" fill="#0b0706" opacity="0.2" />
      <rect x="-97" y="-143" width="194" height="131" rx="13" fill="#fff" />
      <Photo id="ad-photo" src="burger" x={-87} y={-133} w={56} h={56} r={6} />
      <T x={-22} y={-120} s={10.5} w={700}>Weekend offer</T><T x={-22} y={-106} s={8.5} c={MUTE}>Clicks this week</T>
      <rect x="-22" y="-97" width="46" height="16" rx="4" fill="#e7f4ec" /><T x={1} y={-86} s={8} w={600} c="#15803d" a="middle">Running</T>
      {bars.map(([name, v, roas], i) => (
        <g key={name}><T x={-87} y={-59 + i * 17} s={8.5}>{name}</T><rect x="-36" y={-66 + i * 17} width="96" height="8" rx="2" fill="#f3e9e2" /><rect className="sc-fill" x="-36" y={-66 + i * 17} width={96 * v} height="8" rx="2" fill={RED} /><T x={87} y={-59 + i * 17} s={8.5} w={700} a="end">{roas}</T></g>
      ))}
    </g>
  )
}

/** The drawing for each service, by product id. */
export const serviceArt = {
  pos: PosArt, kitchen: KitchenArt, app: AppArt, site: SiteArt, calls: CallsArt,
  riders: RidersArt, signage: SignageArt, loyalty: LoyaltyArt, reports: ReportsArt, marketing: MarketingArt,
}
