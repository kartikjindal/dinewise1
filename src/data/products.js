// The technology side of DineVibe: ten connected services, each with a live demo.
// `links` are the services it passes work to. `need` is the matching planner answer.
export const products = [
  {
    id: 'pos', name: 'Billing & POS', form: 'till', color: '#ff5a4e', need: 'pos',
    title: 'Faster billing for every table.',
    text: 'Orders, GST bills and payments in one place, for dine-in, takeaway and delivery.',
    group: 'Restaurant operations',
    points: ['GST bills for dine-in, takeaway and delivery', 'UPI, card and cash from one screen', 'Orders go straight to the kitchen'],
    sample: [['Table 12', '2 guests, ₹651', 'Paid', 'green'], ['Table 6', '4 guests, ₹1,240', 'Open', 'red'], ['Takeaway', '1 item, ₹252', 'Ready', 'plain']],
    links: ['kitchen', 'reports', 'loyalty'],
  },
  {
    id: 'kitchen', name: 'Kitchen screen', form: 'hat', color: '#f08a00', need: 'pos',
    title: 'All orders in one kitchen queue.',
    text: 'Orders from the counter, app and phone arrive in one place, so nothing gets missed.',
    group: 'Restaurant operations',
    points: ['Counter, app and phone orders in one queue', 'Dishes ticked off as they are cooked', 'Riders are told when an order is ready'],
    sample: [['Order #1046', '3 dishes, counter', 'Late', 'red'], ['Order #1048', '2 dishes, app', 'Cooking', 'plain'], ['Order #1049', '1 dish, phone', 'Ready', 'green']],
    links: ['pos', 'app', 'calls', 'riders'],
  },
  {
    id: 'app', name: 'Ordering app', form: 'phone', color: '#ff5c8a', need: 'app',
    title: 'Direct orders through your own app.',
    text: 'Guests browse, order and track with you directly, and the customer details stay with you.',
    group: 'Ordering and delivery',
    points: ['Your own name, logo and menu', 'Live order tracking for guests', 'Customer details stay with you'],
    sample: [['Paneer pizza', '2 items, ₹560', 'New', 'red'], ['Meera’s order', 'Out for delivery', 'Live', 'green'], ['Saved address', 'Home', 'Reorder', 'plain']],
    links: ['kitchen', 'loyalty', 'riders'],
  },
  {
    id: 'site', name: 'Website', form: 'screen', color: '#2f80ff', need: 'app',
    title: 'A website that takes direct orders.',
    text: 'Your menu and brand, with a direct order button on every page.',
    group: 'Ordering and delivery',
    points: ['Your menu and brand on your own domain', 'A direct order button on every page', 'Built to be found on Google'],
    sample: [['Menu page', 'Prices match billing', 'Live', 'green'], ['Online order', '1 item, ₹290', 'New', 'red'], ['Table booking', 'Tonight, 8:30 pm', 'Booked', 'plain']],
    links: ['kitchen', 'marketing'],
  },
  {
    id: 'calls', name: 'AI phone calls', form: 'chat', color: '#12a594', need: 'calls',
    title: 'Every phone order answered.',
    text: 'An AI voice agent answers the call, takes the order and sends it to the kitchen.',
    group: 'Ordering and delivery',
    points: ['Takes orders over the phone, dish by dish', 'Books tables and answers common questions', 'Passes the call to your team when needed'],
    sample: [['Incoming call', 'New caller', 'Live', 'red'], ['Order #1052', '2 × Paneer pizza', 'New', 'plain'], ['Kitchen', 'Same queue as the app', 'Sent', 'green']],
    links: ['kitchen', 'pos'],
  },
  {
    id: 'riders', name: 'Rider app', form: 'bag', color: '#3fb950', need: 'riders',
    title: 'Live tracking for every delivery.',
    text: 'Riders receive orders on their phone, and guests follow the delivery live.',
    group: 'Ordering and delivery',
    points: ['Orders and addresses on the rider’s phone', 'Guests follow the delivery live', 'Every delivery added to your report'],
    sample: [['Arjun', 'Order #1048, 12 min away', 'Live', 'red'], ['Ravi', 'Order #1045', 'Delivered', 'green'], ['Next order', 'Ready at the counter', 'Assign', 'plain']],
    links: ['app', 'reports'],
  },
  {
    id: 'signage', name: 'Digital signage', form: 'screen', color: '#8f5cff', need: 'brand',
    title: 'Digital menus, updated from one place.',
    text: 'Update every screen at once, schedule menus by time and mark sold-out dishes in one tap.',
    group: 'Restaurant operations',
    points: ['Every screen updated at once', 'Menus that change with the time of day', 'Sold-out dishes hidden in one tap'],
    sample: [['Counter screen', 'Lunch menu', 'Live', 'green'], ['Window screen', 'Weekend offer', 'Scheduled', 'plain'], ['Tiramisu', 'All screens', 'Sold out', 'red']],
    links: ['pos', 'marketing'],
  },
  {
    id: 'loyalty', name: 'Loyalty', form: 'heart', color: '#e5397f', need: 'app',
    title: 'Rewards that bring guests back.',
    text: 'Points, stamps and rewards, added automatically with every order.',
    group: 'Customer growth',
    points: ['Points and stamps on every order', 'Rewards guests can see in your app', 'Offers for guests who stopped visiting'],
    sample: [['Meera', '4 of 6 stamps', 'Active', 'green'], ['Free dessert', '2 more visits', 'Reward', 'red'], ['Kabir', 'Last visit 40 days ago', 'Win back', 'plain']],
    links: ['app', 'pos', 'marketing'],
  },
  {
    id: 'reports', name: 'Reports', form: 'report', color: '#5b6cff', need: 'pos',
    title: 'Clear sales reports, every day.',
    text: 'Sales by hour, channel and dish, available on your phone at any time.',
    group: 'Restaurant operations',
    points: ['Sales by hour, channel and dish', 'Dine-in, app and phone compared', 'Available on your phone at any time'],
    sample: [['Sales today', '112 orders', '₹48,250', 'green'], ['Busiest hour', '8 pm to 9 pm', 'Peak', 'red'], ['Top dish', 'Paneer pizza', '31 sold', 'plain']],
    links: ['pos', 'marketing'],
  },
  {
    id: 'marketing', name: 'Marketing', form: 'megaphone', color: '#ff9f1c', need: 'marketing',
    title: 'Campaigns that bring in more guests.',
    text: 'Search, social and WhatsApp campaigns that lead guests to your website and app.',
    group: 'Customer growth',
    points: ['Google, Instagram and WhatsApp campaigns', 'Guests led to your own website and app', 'Results you can check every week'],
    sample: [['Google', 'Weekend offer', 'Running', 'green'], ['Instagram', 'New menu launch', 'Scheduled', 'plain'], ['WhatsApp', 'Message to regulars', 'Sent', 'red']],
    links: ['site', 'app', 'loyalty'],
  },
]

// Sample menu used by the demos.
export const dishes = [
  { id: 'pizza', name: 'Paneer pizza', price: 320, type: 'Mains', photo: '1565299624946-b28f40a0ae38' },
  { id: 'pasta', name: 'Pesto pasta', price: 290, type: 'Mains', photo: '1621996346565-e3dbc646d9a9' },
  { id: 'burger', name: 'Smash burger', price: 240, type: 'Mains', photo: '1568901346375-23c9450c58cd' },
  { id: 'momo', name: 'Veg momos', price: 160, type: 'Starters', photo: '1496116218417-1a781b1c416c' },
  { id: 'coffee', name: 'Cold coffee', price: 150, type: 'Drinks', photo: '1461023058943-07fcbe16d735' },
  { id: 'cake', name: 'Tiramisu', price: 210, type: 'Desserts', photo: '1571877227200-a0d98ea607e9' },
]

export const planQuestions = [
  {
    id: 'needs', multi: true, label: 'We need help with',
    title: 'What can we help you with?',
    options: [
      { id: 'pos', name: 'Billing & kitchen', form: 'till', say: 'Tills on. Kitchen’s cooking!', note: 'POS, GST bills, kitchen screen, reports.' },
      { id: 'app', name: 'Ordering app & website', form: 'phone', say: 'Ping! Your first direct order.', note: 'Direct orders and loyalty, in your brand.' },
      { id: 'calls', name: 'AI phone answering', form: 'chat', say: 'I’ll get that. You keep cooking.', note: 'Every call picked up and turned into an order.' },
      { id: 'riders', name: 'Delivery & riders', form: 'bag', say: 'Mind the scooter!', note: 'Your own riders, tracked live.' },
      { id: 'marketing', name: 'Marketing', form: 'megaphone', say: 'Look, people are coming!', note: 'Ads, social, influencers, Zomato and Swiggy.' },
      { id: 'brand', name: 'Menu, signage & branding', form: 'menu', say: 'Ooh, fancy sign.', note: 'Menus, screens and a look people remember.' },
      { id: 'unsure', name: 'Not sure yet', form: 'question', say: 'No problem. We’ll figure it out.', note: 'We’ll work it out with you.', alone: true },
    ],
  },
  {
    id: 'kind', label: 'Type of place',
    title: 'What kind of place is it?',
    options: [
      { id: 'cafe', name: 'Café or bakery', form: 'heart', say: 'I can smell the coffee.' },
      { id: 'dine', name: 'Dine-in restaurant', form: 'menu', say: 'Table for one dumpling, please.' },
      { id: 'qsr', name: 'Fast food or takeaway', form: 'bag', say: 'Quick and tasty. My kind of place.' },
      { id: 'cloud', name: 'Cloud kitchen', form: 'hat', say: 'All kitchen, no chairs. Smart.' },
      { id: 'bar', name: 'Bar or lounge', form: 'star', say: 'Cheers to that!' },
    ],
  },
  {
    id: 'outlets', label: 'Outlets',
    title: 'How many outlets do you have?',
    options: [
      { id: 'new', name: 'Opening my first', form: 'heart', say: 'How exciting! I’ll bring balloons.', count: 1 },
      { id: 'one', name: 'Just one', form: 'heart', say: 'One great place. Let’s fill it.', count: 1 },
      { id: 'few', name: '2 to 5', form: 'star', say: 'A little family of restaurants!', count: 3 },
      { id: 'many', name: '6 or more', form: 'star', say: 'That’s a whole neighbourhood.', count: 5 },
    ],
  },
  {
    id: 'have', multi: true, label: 'We already have',
    title: 'What do you already have?',
    options: [
      { id: 'logo', name: 'A logo and brand colours', form: 'star', say: 'Lovely, we’ll build around it.' },
      { id: 'photos', name: 'Good food photos', form: 'phone', say: 'Now I’m hungry.' },
      { id: 'listing', name: 'Zomato or Swiggy listings', form: 'bag', say: 'Good. We can tune those up.' },
      { id: 'pos', name: 'A billing system', form: 'till', say: 'We’ll see what’s worth keeping.' },
      { id: 'social', name: 'An active Instagram', form: 'phone', say: 'Following you already.' },
      { id: 'nothing', name: 'Nothing yet', form: 'star', say: 'A fresh start. My favourite.', note: 'That’s fine. We’ll start from zero.', alone: true },
    ],
  },
  {
    id: 'start', label: 'Start',
    title: 'When would you like to start?',
    options: [
      { id: 'asap', name: 'As soon as possible', form: 'megaphone', say: 'Doors open! Let’s go.' },
      { id: 'soon', name: 'In the next 1–3 months', form: 'report', say: 'Plenty of time to do it well.' },
      { id: 'later', name: 'In 3–6 months', form: 'report', say: 'Nice and early. I like it.' },
      { id: 'explore', name: 'Just exploring', form: 'question', say: 'Look around as long as you like.' },
    ],
  },
]

// Ordering through a delivery app compared with the restaurant's own app.
export const channelRows = [
  { area: 'Guest details', apps: 'Limited', own: 'Yours to keep' },
  { area: 'Offers', apps: 'Within their rules', own: 'Any offer, any day' },
  { area: 'Next order', apps: 'May go to a competitor', own: 'Comes straight to you' },
]

export const launchSteps = [
  { name: 'Free audit', form: 'report', title: 'We review your current setup.', we: 'Review your menu, listings, social media and how orders are handled at peak hours.', you: 'Walk us through your restaurant, in person or on a call.' },
  { name: 'Plan', form: 'menu', title: 'We agree the scope and priorities.', we: 'Recommend where to start, then agree the scope, timeline and pricing with you.', you: 'Tell us your main priorities.' },
  { name: 'Design', form: 'star', title: 'You approve every design.', we: 'Design your screens, menus and campaigns around your brand.', you: 'Review the designs and share your feedback.' },
  { name: 'Build', form: 'screen', title: 'We build and connect everything.', we: 'Set up your billing, app, website and marketing as one system.', you: 'Run your restaurant as usual. We share regular updates.' },
  { name: 'Test', form: 'hat', title: 'We test it with real orders.', we: 'Place test orders from billing to delivery, and fix any issues we find.', you: 'Have your team try it and share their feedback.' },
  { name: 'Launch', form: 'megaphone', title: 'We launch and keep improving.', we: 'Go live with you, track the results and keep improving.', you: 'Review the results with us and plan what comes next.' },
]
