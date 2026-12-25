// Content for the homepage. Figures come from the live site (dinevibes.in).
// Prices are deliberately left out: they are discussed with each client.

export const stats = [
  { value: 15, suffix: '+', label: 'Restaurant partners', sub: 'Across India', color: '#ff8a7a' },
  { value: 5000, suffix: '+', label: 'Orders generated', sub: 'Every month', color: '#ffd166' },
  { value: 1.8, suffix: '×', decimals: 1, label: 'Average growth', sub: 'In 6 months', color: '#c6efa8' },
  { value: 4.6, suffix: '★', decimals: 1, label: 'Client rating', sub: 'Average across partners', color: '#a9d4ff' },
]

// Each service is a form Dumpling can take.
export const services = [
  {
    id: 'ads',
    name: 'Ads',
    word: 'Ads',
    form: 'megaphone',
    bg: '#ffd166',
    badge: 'Most popular',
    role: 'ads team',
    text: 'Google and Meta campaigns with local targeting and continuous A/B testing, to grow both dine-in and delivery.',
  },
  {
    id: 'social',
    name: 'Social media',
    word: 'Social',
    form: 'phone',
    bg: '#ffc2d4',
    role: 'social team',
    text: 'We plan, shoot and publish your Instagram, Facebook and Reels, and manage comments and messages.',
  },
  {
    id: 'influencers',
    name: 'Influencers',
    word: 'Buzz',
    form: 'star',
    bg: '#ffcf5c',
    badge: 'High ROI',
    role: 'influencer manager',
    text: 'We select food creators whose followers match your guests, brief them and manage the full campaign.',
  },
  {
    id: 'crm',
    name: 'CRM & WhatsApp',
    word: 'Regulars',
    form: 'chat',
    bg: '#a9d4ff',
    role: 'WhatsApp CRM',
    text: 'Automated WhatsApp messages, loyalty and win-back offers that turn first-time visitors into regulars, on HubSpot and Klaviyo.',
  },
  {
    id: 'platforms',
    name: 'Zomato & Swiggy',
    word: 'Orders',
    form: 'bag',
    bg: '#c6efa8',
    badge: 'Quick win',
    role: 'delivery-app manager',
    text: 'Better photos, descriptions, tags and ad placements on both apps, to improve your ranking and conversion.',
  },
  {
    id: 'branding',
    name: 'Menu & branding',
    word: 'Brand',
    form: 'menu',
    bg: '#e3d3ff',
    role: 'brand designer',
    text: 'Menu design, digital assets and brand guidelines that present your restaurant consistently everywhere.',
  },
]

// "It changes with your day": one block per time, with a real client result.
export const dayBlocks = [
  {
    time: '9 am',
    bg: '#ffe9d6',
    ink: '#5b1a12',
    form: 'megaphone',
    ask: 'Why is the morning so quiet?',
    title: 'It turns into your ads team.',
    body: 'Launches a breakfast offer to office-goers nearby on Google and Instagram, with a budget cap you set.',
    get: 'a fuller first seating.',
    proof: 'Big Bean Cafe: blended ROAS 1.2× → 2.4×, local visits 850 → 2,400',
  },
  {
    time: '11 am',
    bg: '#c6efa8',
    ink: '#1f4a0d',
    form: 'bag',
    ask: 'Why are we on page 4 of Swiggy?',
    title: 'It turns into your delivery-app manager.',
    body: 'Fixes photos, dish names and offers on Zomato and Swiggy, then keeps an eye on ratings and reviews.',
    get: 'a higher listing and more lunch orders.',
    proof: 'Vanamo: delivery orders 450 → 1,150 a month',
  },
  {
    time: '3 pm',
    bg: '#a9d4ff',
    ink: '#0d2f5b',
    form: 'chat',
    ask: "Last month's regulars haven't come back.",
    title: 'It turns into your WhatsApp CRM.',
    body: "Sends a “we miss you” offer to guests who haven't visited in 30 days, from your own number.",
    get: 'returning guests for the evening.',
    proof: 'The Illusion Cafe: return visitors 12% → 35%',
  },
  {
    time: '6 pm',
    bg: '#ffcf5c',
    ink: '#4a3300',
    form: 'phone',
    ask: 'Nobody knows about our new dessert.',
    title: 'It turns into your social team.',
    body: 'Shoots a reel, brings in local food creators and posts at the hour your followers are online.',
    get: 'a dessert that sells out.',
    proof: 'TART Bengaluru: pre-orders 45 → 280 a week, sold out in 24 hours',
  },
  {
    time: '10 pm',
    bg: '#e3d3ff',
    ink: '#33155b',
    form: 'menu',
    ask: 'Our menu still looks like 2015.',
    title: 'It turns into your brand designer.',
    body: 'Redesigns the menu so your best dishes get seen first, for print, QR and the delivery apps.',
    get: 'a menu that sells.',
    proof: 'Vanamo: menu conversion 6.2% → 12.4%',
  },
]

export const reviews = [
  {
    name: 'Paper & Pie',
    when: '2 months ago',
    quote:
      'Been working with DineVibe for our Bangalore cafes over the last few months. Our Zomato orders are roughly double what they used to be, and the Instagram reels actually feel like our space instead of generic food templates.',
  },
  {
    name: 'TART Bengaluru',
    when: '3 weeks ago',
    quote:
      'We needed help getting word out for our summer box pre-orders. They shot the menu, ran the local ads, and we sold out the first batch in under a day. Super easy team to work with.',
  },
  {
    name: 'Vanamo',
    when: '4 months ago',
    quote:
      'They redid our Swiggy and Zomato photos and cleaned up the menu layout, and people actually started ordering our mains instead of just coffee. Repeat orders went up noticeably after month two.',
  },
  {
    name: 'Big Bean Cafe',
    when: '1 month ago',
    quote:
      'Sorted out our Google listing and delivery app pages before we opened the second outlet. Opening weekend had a proper queue outside, and we still get steady walk-ins from local search.',
  },
  {
    name: 'The Illusion Cafe',
    when: '5 months ago',
    quote:
      'Started with them before our launch for Instagram and WhatsApp updates. Guests still reply to the weekend messages and actually show up with their friends, which beats running random discounts.',
  },
]

export const faqs = [
  {
    id: 'results',
    q: 'How soon will I see results?',
    a: 'Our case studies ran for six months, with the biggest gains towards the end. Delivery-app work tends to move first: Vanamo’s orders climbed within 60 days.',
  },
  {
    id: 'cost',
    q: 'What does it cost?',
    a: 'It depends on your goals and which services you need. We put a plan and pricing together with you on a call, after a free audit.',
  },
  {
    id: 'start',
    q: 'Can I start with just one service?',
    a: 'Yes. Begin with whatever you need most, whether that’s billing, your own app, ads or WhatsApp, and add more when you’re ready.',
  },
  {
    id: 'city',
    q: 'Do you work with restaurants in my city?',
    a: 'Yes. We work with restaurants across India, wherever you are.',
  },
  {
    id: 'tools',
    q: 'Which platforms do you use?',
    a: 'For marketing: Google Ads, Meta Ads, Zomato, Swiggy, HubSpot, WhatsApp, Klaviyo and GA4, all managed in one plan.',
  },
]

export const contact = {
  email: 'dinevibestudio@gmail.com',
  phone: '+91 9258494901',
  whatsapp: 'https://wa.me/919258494901',
  instagram: 'https://www.instagram.com/dinevibe.studio',
  linkedin: 'https://www.linkedin.com/company/dinewise-studio',
}

export const nav = [
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'steps', label: 'How we work' },
  { id: 'faq', label: 'Questions' },
]

// One result per client, shown under the hero. `id` matches caseStudies.js.
export const proof = [
  { id: 'paperandpie', client: 'Paper & Pie', metric: 'orders a month', before: '1,250', after: '2,850' },
  { id: 'tart', client: 'TART Bengaluru', metric: 'pre-orders a week', before: '45', after: '280' },
  { id: 'vanamo', client: 'Vanamo', metric: 'delivery orders a month', before: '450', after: '1,150' },
  { id: 'bigbean', client: 'Big Bean Cafe', metric: 'local visits from Google', before: '850', after: '2,400' },
  { id: 'illusion', client: 'The Illusion Cafe', metric: 'return visitors', before: '12%', after: '35%' },
]
