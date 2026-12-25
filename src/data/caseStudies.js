export const caseStudies = [
  {
    id: 'paperandpie',
    restaurant: 'Paper & Pie',
    category: 'Minimalist Cafe & Roastery',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    accent: '#f97316',
    services: ['Social Media', 'Google Ads', 'Branding'],
    quickMetrics: [
      { label: 'Social', value: '+85%' },
      { label: 'Rating', value: '4.7★' },
      { label: 'Sales', value: '1.9x' }
    ],
    // Dashboard Panel Data
    kpis: [
      { title: 'Total Orders', beforeValue: '1,250', afterValue: '2,850', growth: '+128%' },
      { title: 'Menu Views', beforeValue: '2.5K', afterValue: '12K', growth: '+380%' },
      { title: 'Customer Rating', beforeValue: '4.2', afterValue: '4.7', growth: '+12%' },
      { title: 'Ad Conversion Rate', beforeValue: '1.2%', afterValue: '3.1%', growth: '+158%' }
    ],
    bars: [
      { metric: 'Online Orders', beforePercent: 30, afterPercent: 85, beforeVal: '450', afterVal: '2,100' },
      { metric: 'Menu Views', beforePercent: 25, afterPercent: 95, beforeVal: '2.5K', afterVal: '12K' },
      { metric: 'Monthly Impressions', beforePercent: 20, afterPercent: 90, beforeVal: '15K', afterVal: '85K' }
    ],
    funnel: {
      totalGrowth: '2.2x',
      stages: [
        { name: 'Ad Impressions', before: '15K', after: '85K', growth: '+466%' },
        { name: 'Menu Views', before: '2.5K', after: '12K', growth: '+380%' },
        { name: 'Completed Orders', before: '1.25K', after: '2.85K', growth: '+128%' }
      ]
    },
    timeline: [
      { label: 'Mo 1', value: 20 },
      { label: 'Mo 3', value: 65 },
      { label: 'Mo 6', value: 100 }
    ],
    tabs: {
      Ads: {
        kpis: [
          { title: 'Google Ad Clicks', beforeValue: '620', afterValue: '3,400', growth: '+448%' },
          { title: 'Click-Through Rate', beforeValue: '1.8%', afterValue: '4.6%', growth: '+155%' },
          { title: 'Ad Conversion Rate', beforeValue: '1.2%', afterValue: '3.1%', growth: '+158%' },
          { title: 'Blended ROAS', beforeValue: '1.4x', afterValue: '3.6x', growth: '+157%' }
        ],
        bars: [
          { metric: 'Ad Impressions', beforePercent: 20, afterPercent: 90, beforeVal: '15K', afterVal: '85K' },
          { metric: 'Click-Through Rate', beforePercent: 25, afterPercent: 85, beforeVal: '1.8%', afterVal: '4.6%' },
          { metric: 'Ad-Driven Orders', beforePercent: 20, afterPercent: 92, beforeVal: '190', afterVal: '980' }
        ],
        funnel: {
          totalGrowth: '2.6x',
          stages: [
            { name: 'Search Impressions', before: '15K', after: '85K', growth: '+466%' },
            { name: 'Ad Clicks', before: '620', after: '3.4K', growth: '+448%' },
            { name: 'Paid Orders', before: '190', after: '980', growth: '+415%' }
          ]
        },
        timeline: [
          { label: 'Mo 1', value: 25 },
          { label: 'Mo 3', value: 70 },
          { label: 'Mo 6', value: 100 }
        ]
      },
      Aggregators: {
        kpis: [
          { title: 'Zomato & Swiggy Orders', beforeValue: '450', afterValue: '1,620', growth: '+260%' },
          { title: 'Menu-to-Cart Rate', beforeValue: '8.4%', afterValue: '16.2%', growth: '+93%' },
          { title: 'Platform Rating', beforeValue: '4.2★', afterValue: '4.7★', growth: '+12%' },
          { title: 'Repeat Delivery %', beforeValue: '22%', afterValue: '44%', growth: '+100%' }
        ],
        bars: [
          { metric: 'Aggregator Orders', beforePercent: 28, afterPercent: 92, beforeVal: '450', afterVal: '1,620' },
          { metric: 'Photo Menu CTR', beforePercent: 30, afterPercent: 88, beforeVal: '4.1%', afterVal: '9.3%' },
          { metric: 'Repeat Order Share', beforePercent: 22, afterPercent: 80, beforeVal: '22%', afterVal: '44%' }
        ],
        funnel: {
          totalGrowth: '2.4x',
          stages: [
            { name: 'Listing Views', before: '8.2K', after: '29K', growth: '+253%' },
            { name: 'Menu Opens', before: '1.8K', after: '7.4K', growth: '+311%' },
            { name: 'Delivered Orders', before: '450', after: '1,620', growth: '+260%' }
          ]
        },
        timeline: [
          { label: 'Mo 1', value: 22 },
          { label: 'Mo 3', value: 60 },
          { label: 'Mo 6', value: 100 }
        ]
      }
    }
  },
  {
    id: 'tart',
    restaurant: 'TART Bengaluru',
    category: 'Boulangerie & Patisserie',
    image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=800&q=80',
    accent: '#a855f7',
    services: ['Influencer Marketing', 'Meta Ads'],
    quickMetrics: [
      { label: 'Revenue', value: '2.4x' },
      { label: 'Sell Out', value: '24hr' },
      { label: 'Reach', value: '+180%' }
    ],
    // Dashboard Panel Data
    kpis: [
      { title: 'Store Footfall', beforeValue: '320/wk', afterValue: '950/wk', growth: '+196%' },
      { title: 'Pre-Orders', beforeValue: '45', afterValue: '280', growth: '+522%' },
      { title: 'Repeat Buyers', beforeValue: '14%', afterValue: '39%', growth: '+178%' },
      { title: 'Instagram Reach', beforeValue: '4K', afterValue: '25K', growth: '+525%' }
    ],
    bars: [
      { metric: 'Weekly Pre-Orders', beforePercent: 15, afterPercent: 80, beforeVal: '45', afterVal: '280' },
      { metric: 'Repeat Buyers %', beforePercent: 25, afterPercent: 85, beforeVal: '14%', afterVal: '39%' },
      { metric: 'Influencer ROI', beforePercent: 10, afterPercent: 95, beforeVal: '1.2x', afterVal: '4.5x' }
    ],
    funnel: {
      totalGrowth: '2.8x',
      stages: [
        { name: 'Campaign Reach', before: '4K', after: '25K', growth: '+525%' },
        { name: 'Site Visitors', before: '600', after: '4.5K', growth: '+650%' },
        { name: 'Checkouts', before: '45', after: '280', growth: '+522%' }
      ]
    },
    timeline: [
      { label: 'Launch', value: 10 },
      { label: 'Week 2', value: 85 },
      { label: 'Week 4', value: 100 }
    ],
    tabs: {
      Ads: {
        kpis: [
          { title: 'Meta Ad Reach', beforeValue: '4K', afterValue: '25K', growth: '+525%' },
          { title: 'Link Click-Through', beforeValue: '1.4%', afterValue: '4.2%', growth: '+200%' },
          { title: 'Instagram Clicks', beforeValue: '310', afterValue: '2.1K', growth: '+577%' },
          { title: 'Campaign ROAS', beforeValue: '1.2x', afterValue: '4.5x', growth: '+275%' }
        ],
        bars: [
          { metric: 'Meta Ad Reach', beforePercent: 16, afterPercent: 95, beforeVal: '4K', afterVal: '25K' },
          { metric: 'Link Click-Through', beforePercent: 20, afterPercent: 88, beforeVal: '1.4%', afterVal: '4.2%' },
          { metric: 'Influencer + Ad ROAS', beforePercent: 15, afterPercent: 95, beforeVal: '1.2x', afterVal: '4.5x' }
        ],
        funnel: {
          totalGrowth: '3.2x',
          stages: [
            { name: 'Paid + Creator Reach', before: '4K', after: '25K', growth: '+525%' },
            { name: 'Pre-Order Visits', before: '600', after: '4.5K', growth: '+650%' },
            { name: 'Confirmed Boxes', before: '45', after: '280', growth: '+522%' }
          ]
        },
        timeline: [
          { label: 'Launch', value: 15 },
          { label: 'Week 2', value: 80 },
          { label: 'Week 4', value: 100 }
        ]
      },
      Aggregators: {
        kpis: [
          { title: 'Direct Pre-Orders', beforeValue: '45/wk', afterValue: '280/wk', growth: '+522%' },
          { title: 'Weekend Sell-Out', beforeValue: '5 days', afterValue: '24 hrs', growth: '5x faster' },
          { title: 'Combo Upsell Rate', beforeValue: '18%', afterValue: '46%', growth: '+155%' },
          { title: 'Aggregator Share', beforeValue: '38%', afterValue: '62%', growth: '+63%' }
        ],
        bars: [
          { metric: 'Weekly Box Orders', beforePercent: 16, afterPercent: 92, beforeVal: '45', afterVal: '280' },
          { metric: 'Combo Upsell Rate', beforePercent: 25, afterPercent: 84, beforeVal: '18%', afterVal: '46%' },
          { metric: 'Repeat Buyers', beforePercent: 20, afterPercent: 78, beforeVal: '14%', afterVal: '39%' }
        ],
        funnel: {
          totalGrowth: '2.5x',
          stages: [
            { name: 'Menu Discovery', before: '1.1K', after: '6.8K', growth: '+518%' },
            { name: 'Cart Additions', before: '140', after: '720', growth: '+414%' },
            { name: 'Completed Orders', before: '45', after: '280', growth: '+522%' }
          ]
        },
        timeline: [
          { label: 'Launch', value: 20 },
          { label: 'Week 2', value: 75 },
          { label: 'Week 4', value: 100 }
        ]
      }
    }
  },
  {
    id: 'vanamo',
    restaurant: 'Vanamo',
    category: 'Global Eats & Caffeinary',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80',
    accent: '#06b6d4',
    services: ['Platform Optimisation', 'Menu Design'],
    quickMetrics: [
      { label: 'Delivery', value: '+85%' },
      { label: 'Repeat.', value: '48%' },
      { label: 'Menu CTR', value: '12.4%' }
    ],
    // Dashboard Panel Data
    kpis: [
      { title: 'Zomato/Swiggy Orders', beforeValue: '450', afterValue: '1,150', growth: '+155%' },
      { title: 'Repeat Customers', beforeValue: '24%', afterValue: '48%', growth: '+100%' },
      { title: 'Menu Conversion', beforeValue: '6.2%', afterValue: '12.4%', growth: '+100%' },
      { title: 'Menu Clicks', beforeValue: '1.4K', afterValue: '5.2K', growth: '+271%' }
    ],
    bars: [
      { metric: 'Delivery Orders', beforePercent: 35, afterPercent: 95, beforeVal: '450', afterVal: '1,150' },
      { metric: 'Menu Conversion %', beforePercent: 20, afterPercent: 85, beforeVal: '6.2%', afterVal: '12.4%' },
      { metric: 'Repeat Order Rate', beforePercent: 25, afterPercent: 75, beforeVal: '24%', afterVal: '48%' }
    ],
    funnel: {
      totalGrowth: '1.9x',
      stages: [
        { name: 'Platform Impressions', before: '12K', after: '35K', growth: '+191%' },
        { name: 'Menu Clicks', before: '1.4K', after: '5.2K', growth: '+271%' },
        { name: 'Net Orders', before: '450', after: '1,150', growth: '+155%' }
      ]
    },
    timeline: [
      { label: 'Day 1', value: 10 },
      { label: 'Day 30', value: 50 },
      { label: 'Day 60', value: 100 }
    ],
    tabs: {
      Ads: {
        kpis: [
          { title: 'Platform Ad Spend ROI', beforeValue: '1.5x', afterValue: '3.8x', growth: '+153%' },
          { title: 'Promoted Clicks', beforeValue: '680', afterValue: '3,100', growth: '+355%' },
          { title: 'New Guest Share', beforeValue: '32%', afterValue: '58%', growth: '+81%' },
          { title: 'Promoted CTR', beforeValue: '3.1%', afterValue: '7.4%', growth: '+138%' }
        ],
        bars: [
          { metric: 'Sponsored Impressions', beforePercent: 22, afterPercent: 90, beforeVal: '6K', afterVal: '24K' },
          { metric: 'Promoted CTR', beforePercent: 25, afterPercent: 86, beforeVal: '3.1%', afterVal: '7.4%' },
          { metric: 'New Guest Orders', beforePercent: 24, afterPercent: 88, beforeVal: '180', afterVal: '690' }
        ],
        funnel: {
          totalGrowth: '2.3x',
          stages: [
            { name: 'Sponsored Reach', before: '6K', after: '24K', growth: '+300%' },
            { name: 'Promoted Menu Opens', before: '680', after: '3.1K', growth: '+355%' },
            { name: 'New Customer Orders', before: '180', after: '690', growth: '+283%' }
          ]
        },
        timeline: [
          { label: 'Day 1', value: 15 },
          { label: 'Day 30', value: 58 },
          { label: 'Day 60', value: 100 }
        ]
      },
      Aggregators: {
        kpis: [
          { title: 'Zomato & Swiggy Orders', beforeValue: '450', afterValue: '1,150', growth: '+155%' },
          { title: 'Menu Conversion', beforeValue: '6.2%', afterValue: '12.4%', growth: '+100%' },
          { title: 'Repeat Customers', beforeValue: '24%', afterValue: '48%', growth: '+100%' },
          { title: 'Menu Clicks', beforeValue: '1.4K', afterValue: '5.2K', growth: '+271%' }
        ],
        bars: [
          { metric: 'Delivery Orders', beforePercent: 35, afterPercent: 95, beforeVal: '450', afterVal: '1,150' },
          { metric: 'Menu Conversion %', beforePercent: 20, afterPercent: 85, beforeVal: '6.2%', afterVal: '12.4%' },
          { metric: 'Repeat Order Rate', beforePercent: 25, afterPercent: 75, beforeVal: '24%', afterVal: '48%' }
        ],
        funnel: {
          totalGrowth: '1.9x',
          stages: [
            { name: 'Platform Impressions', before: '12K', after: '35K', growth: '+191%' },
            { name: 'Menu Clicks', before: '1.4K', after: '5.2K', growth: '+271%' },
            { name: 'Net Orders', before: '450', after: '1,150', growth: '+155%' }
          ]
        },
        timeline: [
          { label: 'Day 1', value: 10 },
          { label: 'Day 30', value: 50 },
          { label: 'Day 60', value: 100 }
        ]
      }
    }
  },
  {
    id: 'bigbean',
    restaurant: 'Big Bean Cafe',
    category: 'Premium Coffee Shop',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    accent: '#10b981',
    services: ['Google Ads', 'Zomato Optimisation', 'CRM'],
    quickMetrics: [
      { label: 'Outlets', value: '2' },
      { label: 'Rating', value: '4.4★' },
      { label: 'ROAS', value: '2.4x' }
    ],
    // Dashboard Panel Data
    kpis: [
      { title: 'Google Local Visits', beforeValue: '850', afterValue: '2,400', growth: '+182%' },
      { title: 'Zomato CTR', beforeValue: '4.2%', afterValue: '8.6%', growth: '+104%' },
      { title: 'Customer Return Rate', beforeValue: '15%', afterValue: '28%', growth: '+86%' },
      { title: 'Blended ROAS', beforeValue: '1.2x', afterValue: '2.4x', growth: '+100%' }
    ],
    bars: [
      { metric: 'Local Searches', beforePercent: 20, afterPercent: 85, beforeVal: '850', afterVal: '2,400' },
      { metric: 'Zomato CTR %', beforePercent: 15, afterPercent: 95, beforeVal: '4.2%', afterVal: '8.6%' },
      { metric: 'Return Customers', beforePercent: 25, afterPercent: 90, beforeVal: '15%', afterVal: '28%' }
    ],
    funnel: {
      totalGrowth: '1.8x',
      stages: [
        { name: 'Ad Impressions', before: '12K', after: '45K', growth: '+275%' },
        { name: 'Store Directions', before: '450', after: '1,850', growth: '+311%' },
        { name: 'Zomato Orders', before: '320', after: '940', growth: '+193%' }
      ]
    },
    timeline: [
      { label: 'Month 1', value: 30 },
      { label: 'Month 3', value: 70 },
      { label: 'Month 6', value: 100 }
    ],
    tabs: {
      Ads: {
        kpis: [
          { title: 'Google Local Visits', beforeValue: '850', afterValue: '2,400', growth: '+182%' },
          { title: 'Direction Taps', beforeValue: '450', afterValue: '1,850', growth: '+311%' },
          { title: 'Ad-Driven Calls', beforeValue: '110', afterValue: '420', growth: '+281%' },
          { title: 'Blended ROAS', beforeValue: '1.2x', afterValue: '2.4x', growth: '+100%' }
        ],
        bars: [
          { metric: 'Local Search Views', beforePercent: 20, afterPercent: 85, beforeVal: '850', afterVal: '2,400' },
          { metric: 'Map Direction Taps', beforePercent: 18, afterPercent: 90, beforeVal: '450', afterVal: '1,850' },
          { metric: 'Ad-Driven Calls', beforePercent: 25, afterPercent: 82, beforeVal: '110', afterVal: '420' }
        ],
        funnel: {
          totalGrowth: '2.1x',
          stages: [
            { name: 'Google Impressions', before: '12K', after: '45K', growth: '+275%' },
            { name: 'Store Directions', before: '450', after: '1,850', growth: '+311%' },
            { name: 'Walk-in Redemptions', before: '140', after: '580', growth: '+314%' }
          ]
        },
        timeline: [
          { label: 'Month 1', value: 28 },
          { label: 'Month 3', value: 68 },
          { label: 'Month 6', value: 100 }
        ]
      },
      Aggregators: {
        kpis: [
          { title: 'Zomato CTR', beforeValue: '4.2%', afterValue: '8.6%', growth: '+104%' },
          { title: 'Zomato Orders', beforeValue: '320', afterValue: '940', growth: '+193%' },
          { title: 'Outlet Rating', beforeValue: '4.0★', afterValue: '4.4★', growth: '+10%' },
          { title: 'Repeat Orders', beforeValue: '15%', afterValue: '28%', growth: '+86%' }
        ],
        bars: [
          { metric: 'Zomato CTR %', beforePercent: 15, afterPercent: 95, beforeVal: '4.2%', afterVal: '8.6%' },
          { metric: 'Monthly Orders', beforePercent: 25, afterPercent: 88, beforeVal: '320', afterVal: '940' },
          { metric: 'Repeat Customers', beforePercent: 25, afterPercent: 90, beforeVal: '15%', afterVal: '28%' }
        ],
        funnel: {
          totalGrowth: '1.9x',
          stages: [
            { name: 'Zomato Views', before: '7.6K', after: '19K', growth: '+150%' },
            { name: 'Menu Opens', before: '980', after: '3.2K', growth: '+226%' },
            { name: 'Zomato Orders', before: '320', after: '940', growth: '+193%' }
          ]
        },
        timeline: [
          { label: 'Month 1', value: 32 },
          { label: 'Month 3', value: 74 },
          { label: 'Month 6', value: 100 }
        ]
      }
    }
  },
  {
    id: 'illusion',
    restaurant: 'The Illusion Cafe',
    category: 'Boutique Cafe',
    image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80',
    accent: '#ec4899',
    services: ['Social Media', 'WhatsApp CRM'],
    quickMetrics: [
      { label: 'Returns', value: '35%' },
      { label: 'Views', value: '4k+' },
      { label: 'Visits', value: 'Top' }
    ],
    // Dashboard Panel Data
    kpis: [
      { title: 'WhatsApp Opt-ins', beforeValue: '45', afterValue: '320', growth: '+611%' },
      { title: 'Organic Reach', beforeValue: '1.2k', afterValue: '8.5k', growth: '+608%' },
      { title: 'Return Visitors', beforeValue: '12%', afterValue: '35%', growth: '+191%' },
      { title: 'Weekend Turnout', beforeValue: '120', afterValue: '450', growth: '+275%' }
    ],
    bars: [
      { metric: 'CRM Subscribers', beforePercent: 10, afterPercent: 95, beforeVal: '45', afterVal: '320' },
      { metric: 'Re-engagement %', beforePercent: 15, afterPercent: 85, beforeVal: '12%', afterVal: '35%' },
      { metric: 'Weekend Footfall', beforePercent: 30, afterPercent: 90, beforeVal: '120', afterVal: '450' }
    ],
    funnel: {
      totalGrowth: '2.1x',
      stages: [
        { name: 'Instagram Reach', before: '1.2K', after: '8.5K', growth: '+608%' },
        { name: 'Profile Views', before: '250', after: '1.4K', growth: '+460%' },
        { name: 'CRM Opt-ins', before: '45', after: '320', growth: '+611%' }
      ]
    },
    timeline: [
      { label: 'Wk 1', value: 15 },
      { label: 'Wk 4', value: 45 },
      { label: 'Wk 8', value: 100 }
    ],
    tabs: {
      Ads: {
        kpis: [
          { title: 'Paid Reel Reach', beforeValue: '1.2k', afterValue: '14.2k', growth: '+1,083%' },
          { title: 'Profile Visits', beforeValue: '250', afterValue: '2.6k', growth: '+940%' },
          { title: 'DM / Offer Taps', beforeValue: '45', afterValue: '320', growth: '+611%' },
          { title: 'Weekend Ad Bookings', beforeValue: '35', afterValue: '195', growth: '+457%' }
        ],
        bars: [
          { metric: 'Paid Reach', beforePercent: 12, afterPercent: 94, beforeVal: '1.2K', afterVal: '14.2K' },
          { metric: 'DM / Offer Taps', beforePercent: 15, afterPercent: 86, beforeVal: '45', afterVal: '320' },
          { metric: 'Ad-Booked Tables', beforePercent: 18, afterPercent: 88, beforeVal: '35', afterVal: '195' }
        ],
        funnel: {
          totalGrowth: '3.1x',
          stages: [
            { name: 'Ad Impressions', before: '1.2K', after: '14.2K', growth: '+1,083%' },
            { name: 'Profile & Link Taps', before: '250', after: '2.6K', growth: '+940%' },
            { name: 'Weekend Bookings', before: '35', after: '195', growth: '+457%' }
          ]
        },
        timeline: [
          { label: 'Wk 1', value: 18 },
          { label: 'Wk 4', value: 52 },
          { label: 'Wk 8', value: 100 }
        ]
      },
      Aggregators: {
        kpis: [
          { title: 'Direct Table Bookings', beforeValue: '40', afterValue: '210', growth: '+425%' },
          { title: 'Zomato Discovery', beforeValue: '900', afterValue: '4.1k', growth: '+355%' },
          { title: 'Repeat Diners', beforeValue: '12%', afterValue: '35%', growth: '+191%' },
          { title: 'Menu & Photo Views', beforeValue: '210', afterValue: '1.3k', growth: '+519%' }
        ],
        bars: [
          { metric: 'Listing Views', beforePercent: 20, afterPercent: 90, beforeVal: '900', afterVal: '4.1K' },
          { metric: 'Table Reservations', beforePercent: 18, afterPercent: 88, beforeVal: '40', afterVal: '210' },
          { metric: 'Repeat Diners %', beforePercent: 20, afterPercent: 85, beforeVal: '12%', afterVal: '35%' }
        ],
        funnel: {
          totalGrowth: '2.4x',
          stages: [
            { name: 'Platform Discovery', before: '900', after: '4.1K', growth: '+355%' },
            { name: 'Menu & Photo Views', before: '210', after: '1.3K', growth: '+519%' },
            { name: 'Walk-in & Table Orders', before: '40', after: '210', growth: '+425%' }
          ]
        },
        timeline: [
          { label: 'Wk 1', value: 20 },
          { label: 'Wk 4', value: 50 },
          { label: 'Wk 8', value: 100 }
        ]
      }
    }
  }
]
