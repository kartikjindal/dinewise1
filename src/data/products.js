// The technology side of DineVibe: ten connected services, each with a live demo.
// `links` are the services it passes work to. `need` is the matching planner answer.
export const products = [
  {
    id: 'pos', name: 'Billing & POS', form: 'till', color: '#ff5a4e', need: 'pos',
    title: 'Bill a table in a few taps.',
    text: 'Orders, GST bills and payments in one place, for dine-in, takeaway and delivery.',
    links: ['kitchen', 'reports', 'loyalty'],
  },
  {
    id: 'kitchen', name: 'Kitchen screen', form: 'hat', color: '#f08a00', need: 'pos',
    title: 'Every order lands in the kitchen.',
    text: 'Counter, app and phone orders arrive as one queue, so nobody shouts or loses a slip.',
    links: ['pos', 'app', 'calls', 'riders'],
  },
  {
    id: 'app', name: 'Ordering app', form: 'phone', color: '#ff5c8a', need: 'app',
    title: 'Your own app, with your name on it.',
    text: 'Guests browse, order and track with you directly, and you keep the customer.',
    links: ['kitchen', 'loyalty', 'riders'],
  },
  {
    id: 'site', name: 'Website', form: 'screen', color: '#2f80ff', need: 'app',
    title: 'A website that takes orders.',
    text: 'Your menu, your brand and a direct order button. Make one now: type your restaurant’s name.',
    links: ['kitchen', 'marketing'],
  },
  {
    id: 'calls', name: 'AI phone calls', form: 'chat', color: '#12a594', need: 'calls',
    title: 'No missed call on a busy Friday.',
    text: 'An AI voice agent picks up, takes the order and sends it to the kitchen.',
    links: ['kitchen', 'pos'],
  },
  {
    id: 'riders', name: 'Rider app', form: 'bag', color: '#3fb950', need: 'riders',
    title: 'See every delivery, door to door.',
    text: 'Your riders get the order on their phone, and your guest watches it arrive.',
    links: ['app', 'reports'],
  },
  {
    id: 'signage', name: 'Digital signage', form: 'screen', color: '#8f5cff', need: 'brand',
    title: 'Menus that follow the clock.',
    text: 'Update every TV in the restaurant at once. Sold out? One tap and it’s off the board.',
    links: ['pos', 'marketing'],
  },
  {
    id: 'loyalty', name: 'Loyalty', form: 'heart', color: '#e5397f', need: 'app',
    title: 'Turn a first order into a habit.',
    text: 'Points, stamps and rewards that add up by themselves on every order.',
    links: ['app', 'pos', 'marketing'],
  },
  {
    id: 'reports', name: 'Reports', form: 'report', color: '#5b6cff', need: 'pos',
    title: 'Know your day before you lock up.',
    text: 'Sales by hour, channel and dish, on your phone, without opening a spreadsheet.',
    links: ['pos', 'marketing'],
  },
  {
    id: 'marketing', name: 'Marketing', form: 'megaphone', color: '#ff9f1c', need: 'marketing',
    title: 'Then we fill the tables.',
    text: 'Search, social and WhatsApp campaigns that send people to your own channels.',
    links: ['site', 'app', 'loyalty'],
  },
]

// Sample menu used by the demos.
export const dishes = [
  { id: 'pizza', name: 'Paneer pizza', price: 320, emoji: '🍕' },
  { id: 'pasta', name: 'Pesto pasta', price: 290, emoji: '🍝' },
  { id: 'burger', name: 'Smash burger', price: 240, emoji: '🍔' },
  { id: 'momo', name: 'Veg momos', price: 160, emoji: '🥟' },
  { id: 'coffee', name: 'Cold coffee', price: 150, emoji: '🥤' },
  { id: 'cake', name: 'Tiramisu', price: 210, emoji: '🍰' },
]

export const planQuestions = [
  {
    id: 'needs', multi: true, label: 'We need help with',
    title: 'What can we help you with?',
    options: [
      { id: 'pos', name: 'Billing & kitchen', note: 'POS, GST bills, kitchen screen, reports.' },
      { id: 'app', name: 'Ordering app & website', note: 'Direct orders and loyalty, in your brand.' },
      { id: 'calls', name: 'AI phone answering', note: 'Every call picked up and turned into an order.' },
      { id: 'riders', name: 'Delivery & riders', note: 'Your own riders, tracked live.' },
      { id: 'marketing', name: 'Marketing', note: 'Ads, social, influencers, Zomato and Swiggy.' },
      { id: 'brand', name: 'Menu, signage & branding', note: 'Menus, screens and a look people remember.' },
      { id: 'unsure', name: 'Not sure yet', note: 'We’ll work it out with you.', alone: true },
    ],
  },
  {
    id: 'kind', label: 'Type of place',
    title: 'What kind of place is it?',
    options: [
      { id: 'cafe', name: 'Café or bakery' },
      { id: 'dine', name: 'Dine-in restaurant' },
      { id: 'qsr', name: 'Fast food or takeaway' },
      { id: 'cloud', name: 'Cloud kitchen' },
      { id: 'bar', name: 'Bar or lounge' },
    ],
  },
  {
    id: 'outlets', label: 'Outlets',
    title: 'How many outlets do you have?',
    options: [
      { id: 'new', name: 'Opening my first', count: 1 },
      { id: 'one', name: 'Just one', count: 1 },
      { id: 'few', name: '2 to 5', count: 3 },
      { id: 'many', name: '6 or more', count: 5 },
    ],
  },
  {
    id: 'have', multi: true, label: 'We already have',
    title: 'What do you already have?',
    options: [
      { id: 'logo', name: 'A logo and brand colours' },
      { id: 'photos', name: 'Good food photos' },
      { id: 'listing', name: 'Zomato or Swiggy listings' },
      { id: 'pos', name: 'A billing system' },
      { id: 'social', name: 'An active Instagram' },
      { id: 'nothing', name: 'Nothing yet', note: 'That’s fine. We’ll start from zero.', alone: true },
    ],
  },
  {
    id: 'start', label: 'Start',
    title: 'When would you like to start?',
    options: [
      { id: 'asap', name: 'As soon as possible' },
      { id: 'soon', name: 'In the next 1–3 months' },
      { id: 'later', name: 'In 3–6 months' },
      { id: 'explore', name: 'Just exploring' },
    ],
  },
]
