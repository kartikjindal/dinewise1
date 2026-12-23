// One line-icon set for the whole site: 24×24, 1.75px stroke.
const paths = {
  pos: 'M3 4h18v11H3zM8 20h8M12 15v5M7 8h5M7 11h3M16 8h1.5M16 11h1.5',
  kitchen: 'M4 3h16v18H4zM8 8h8M8 12h8M8 16h4M9 3v2h6V3',
  app: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18.5h2',
  site: 'M3 5h18v14H3zM3 9h18M6 7h.01M8.5 7h.01',
  calls: 'M22 16.920v3a2 2 0 0 1-2.180 2 19.8 19.8 0 0 1-8.630-3.070 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.120 4.180 2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720c.13.96.36 1.9.7 2.810a2 2 0 0 1-.45 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.45c.91.34 1.850.57 2.810.7A2 2 0 0 1 22 16.920z',
  riders: 'M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  signage: 'M2 4h20v13H2zM8 21h8M6 8h7M6 12h5M17 8v5',
  loyalty: 'M3 6h18v12H3zM3 10h18M7 14h4M16 14h1',
  reports: 'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6',
  marketing: 'M3 10v4h4l8 5V5l-8 5H3zM18.5 9a4 4 0 0 1 0 6',
  ads: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
  social: 'M4 4h16v16H4zM12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM16.8 7.2h.01',
  influencers: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.5-3.7 3-5.5 6.5-5.5s6 1.8 6.5 5.5M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .7 3.2 2.4 3.5 5.2',
  crm: 'M4 4h16v12H9l-5 4zM8 8.5h8M8 12h5',
  platforms: 'M5 8h14l1 13H4zM8.5 8a3.5 3.5 0 0 1 7 0',
  branding: 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  down: 'M6 9l6 6 6-6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
}

export default function Icon({ name, size = 22, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={`flex-none ${className}`} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
