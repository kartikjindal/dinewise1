/** Faint food doodles behind every section, so no colour sits completely flat. */
export default function Doodles() {
  return (
    <svg className="doodles pointer-events-none fixed inset-0 -z-10 h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="doodle-pattern" width="420" height="380" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <g fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M40 40 L100 58 L56 104 Z M44 52 L90 65 M62 68 v1 M70 80 v1" />
            <path d="M190 40 h46 v26 a20 20 0 0 1 -20 20 h-6 a20 20 0 0 1 -20 -20 Z M236 48 h8 a9 9 0 0 1 0 20 h-9 M202 28 q-6 -8 0 -16 M220 28 q-6 -8 0 -16" />
            <path d="M320 86 a34 30 0 0 1 68 0 Z M314 96 h80 M320 106 a34 14 0 0 0 68 0 Z" />
            <path d="M60 200 v24 a10 10 0 0 0 20 0 v-24 M70 200 v66 M112 266 v-66 q16 14 0 40" />
            <path d="M180 246 q6 -44 46 -44 t46 44 Z M208 204 q4 18 -4 30 M226 202 v30 M244 206 q-4 16 4 28" />
            <path d="M330 200 l8 18 19 2 -14 13 4 19 -17 -10 -17 10 4 -19 -14 -13 19 -2 Z" />
            <path d="M40 330 c-14 -12 -20 -20 -20 -29 a12 12 0 0 1 20 -8 a12 12 0 0 1 20 8 c0 9 -6 17 -20 29 Z" />
            <path d="M160 350 l16 -52 h36 l16 52 M168 324 h52 M194 298 l10 -26" />
            <path d="M320 330 a36 36 0 1 0 72 0 a36 36 0 1 0 -72 0 M344 330 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0" />
          </g>
        </pattern>
      </defs>
      <rect className="doodle-drift" x="-10%" y="-60%" width="120%" height="220%" fill="url(#doodle-pattern)" />
    </svg>
  )
}
