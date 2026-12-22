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
      { id: 'pos', name: 'Billing & kitchen', emoji: '🧾', form: 'till', say: 'Tills on. Kitchen’s cooking!', note: 'POS, GST bills, kitchen screen, reports.' },
      { id: 'app', name: 'Ordering app & website', emoji: '📱', form: 'phone', say: 'Ping! Your first direct order.', note: 'Direct orders and loyalty, in your brand.' },
      { id: 'calls', name: 'AI phone answering', emoji: '📞', form: 'chat', say: 'I’ll get that. You keep cooking.', note: 'Every call picked up and turned into an order.' },
      { id: 'riders', name: 'Delivery & riders', emoji: '🛵', form: 'bag', say: 'Mind the scooter!', note: 'Your own riders, tracked live.' },
      { id: 'marketing', name: 'Marketing', emoji: '📣', form: 'megaphone', say: 'Look, people are coming!', note: 'Ads, social, influencers, Zomato and Swiggy.' },
      { id: 'brand', name: 'Menu, signage & branding', emoji: '🎨', form: 'menu', say: 'Ooh, fancy sign.', note: 'Menus, screens and a look people remember.' },
      { id: 'unsure', name: 'Not sure yet', emoji: '💡', form: 'question', say: 'No problem. We’ll figure it out.', note: 'We’ll work it out with you.', alone: true },
    ],
  },
  {
    id: 'kind', label: 'Type of place',
    title: 'What kind of place is it?',
    options: [
      { id: 'cafe', name: 'Café or bakery', emoji: '☕', form: 'heart', say: 'I can smell the coffee.' },
      { id: 'dine', name: 'Dine-in restaurant', emoji: '🍛', form: 'menu', say: 'Table for one dumpling, please.' },
      { id: 'qsr', name: 'Fast food or takeaway', emoji: '🍔', form: 'bag', say: 'Quick and tasty. My kind of place.' },
      { id: 'cloud', name: 'Cloud kitchen', emoji: '🍱', form: 'hat', say: 'All kitchen, no chairs. Smart.' },
      { id: 'bar', name: 'Bar or lounge', emoji: '🍹', form: 'star', say: 'Cheers to that!' },
    ],
  },
  {
    id: 'outlets', label: 'Outlets',
    title: 'How many outlets do you have?',
    options: [
      { id: 'new', name: 'Opening my first', emoji: '🌱', form: 'heart', say: 'How exciting! I’ll bring balloons.', count: 1 },
      { id: 'one', name: 'Just one', emoji: '🏠', form: 'heart', say: 'One great place. Let’s fill it.', count: 1 },
      { id: 'few', name: '2 to 5', emoji: '🏘️', form: 'star', say: 'A little family of restaurants!', count: 3 },
      { id: 'many', name: '6 or more', emoji: '🏙️', form: 'star', say: 'That’s a whole neighbourhood.', count: 5 },
    ],
  },
  {
    id: 'have', multi: true, label: 'We already have',
    title: 'What do you already have?',
    options: [
      { id: 'logo', name: 'A logo and brand colours', emoji: '🖌️', form: 'star', say: 'Lovely, we’ll build around it.' },
      { id: 'photos', name: 'Good food photos', emoji: '📸', form: 'phone', say: 'Now I’m hungry.' },
      { id: 'listing', name: 'Zomato or Swiggy listings', emoji: '🛍️', form: 'bag', say: 'Good. We can tune those up.' },
      { id: 'pos', name: 'A billing system', emoji: '🖥️', form: 'till', say: 'We’ll see what’s worth keeping.' },
      { id: 'social', name: 'An active Instagram', emoji: '💬', form: 'phone', say: 'Following you already.' },
      { id: 'nothing', name: 'Nothing yet', emoji: '✨', form: 'star', say: 'A fresh start. My favourite.', note: 'That’s fine. We’ll start from zero.', alone: true },
    ],
  },
  {
    id: 'start', label: 'Start',
    title: 'When would you like to start?',
    options: [
      { id: 'asap', name: 'As soon as possible', emoji: '🚀', form: 'megaphone', say: 'Doors open! Let’s go.' },
      { id: 'soon', name: 'In the next 1–3 months', emoji: '🗓️', form: 'report', say: 'Plenty of time to do it well.' },
      { id: 'later', name: 'In 3–6 months', emoji: '🌤️', form: 'report', say: 'Nice and early. I like it.' },
      { id: 'explore', name: 'Just exploring', emoji: '👀', form: 'question', say: 'Look around as long as you like.' },
    ],
  },
]

// Ordering through a delivery app compared with the restaurant's own app.
export const channelRows = [
  { area: 'Commission', apps: 'A share of every order', own: 'None to a delivery app' },
  { area: 'Customer details', apps: 'You see very little', own: 'Yours, to keep and use' },
  { area: 'Offers', apps: 'Within their rules', own: 'Any offer, any day' },
  { area: 'Delivery', apps: 'Mostly their riders', own: 'Your riders, tracked live' },
  { area: 'Coming back', apps: 'They may see a rival first', own: 'They come straight to you' },
]

export const launchSteps = [
  { name: 'Free audit', form: 'report', title: 'We look at what you have.', we: 'Go through your menu, listings, socials and how orders move on a busy night.', you: 'Show us around, in person or on a call.' },
  { name: 'Plan', form: 'menu', title: 'We agree the plan.', we: 'Suggest which services to start with, then set the scope, timeline and price with you.', you: 'Pick what matters most right now.' },
  { name: 'Design', form: 'star', title: 'You see it first.', we: 'Design your screens, menus and campaigns around your brand.', you: 'Tell us what feels right and what doesn’t.' },
  { name: 'Build', form: 'screen', title: 'We put it together.', we: 'Build and connect your billing, app, website and marketing.', you: 'Run your restaurant. We’ll check in as we go.' },
  { name: 'Test', form: 'hat', title: 'We try it with real orders.', we: 'Place test orders from the counter to the door, and fix what gets in the way.', you: 'Let your team try it and tell us what’s awkward.' },
  { name: 'Launch', form: 'megaphone', title: 'We go live, then keep going.', we: 'Launch with you, watch the numbers and keep improving.', you: 'Enjoy the full house.' },
]
