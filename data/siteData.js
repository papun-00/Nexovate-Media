export const SECTION_LABELS = [
  'Home',
  'Services',
  'Story',
  'Analytics',
  'Process',
  'Cases',
  'PR',
  'Studio',
  'AI',
  'Social',
  'Awards',
  'Plans & ROI',
  'CTA',
  'Footer'
];

export const MARQUEE_BRANDS = [
  'TechNova',
  'Luxe Beauty',
  'GreenFuture',
  'Nexus Fintech',
  'Aura Labs',
  'Velvet Collective',
  'Odisha Ventures',
  'Kinetix AI'
];

export const SERVICES = [
  {
    num: '01',
    title: 'Brand Strategy',
    description: 'Deep market research and positioning that sets your brand apart from the noise.',
    icon: '🧭',
    cardTitle: 'Brand Strategy',
    cardTagline: 'Research × Positioning × Narrative',
    pill: 'Market Differentiation'
  },
  {
    num: '02',
    title: 'Creative Production',
    description: 'Cinematic visuals, viral content, and design that stops the scroll.',
    icon: '🎬',
    cardTitle: 'Creative Production',
    cardTagline: 'Film × Identity × Motion',
    pill: 'Scroll-Stopping Craft'
  },
  {
    num: '03',
    title: 'Media Buying',
    description: 'Data-driven ad placement across every major platform for maximum ROI.',
    icon: '📡',
    cardTitle: 'Media Buying',
    cardTagline: 'Omnichannel × Bidding × Attribution',
    pill: '3.4x Average ROAS'
  },
  {
    num: '04',
    title: 'PR & Influence',
    description: 'Strategic communication and influencer partnerships that build authority.',
    icon: '🚀',
    cardTitle: 'Full-Service Marketing',
    cardTagline: 'Strategy × Creativity × Technology',
    pill: '200M+ Audience Reach'
  }
];

export const TIMELINE = [
  {
    year: '01.06.2026',
    title: 'Founded with a Vision',
    description: 'Nexovate Media launched on June 1, 2026 with a mission to redefine how brands connect with audiences in the digital age.'
  },
  {
    year: 'Q3 2026',
    title: 'First 50 Clients',
    description: 'Rapid growth powered by breakthrough campaigns for startups and Fortune 500 companies alike.'
  },
  {
    year: 'Q4 2026',
    title: 'AI-Powered Transformation',
    description: 'Integrated machine learning and predictive analytics into every campaign for data-backed creativity.'
  },
  {
    year: '2027',
    title: 'Global Expansion',
    description: 'Established our headquarters in Bhubaneswar — bringing our unique approach to brands from the heart of Odisha.'
  },
  {
    year: '2027+',
    title: 'The Future of Marketing',
    description: 'Pioneering the next generation of immersive, interactive, and intelligent brand experiences.'
  }
];

export const ANALYTICS_PERIODS = {
  '7D': {
    label: 'Last 7 Days',
    bars: [52, 64, 58, 74, 69, 86, 91, 84, 79, 95],
    channels: [
      { name: 'Paid Social', share: '44%' },
      { name: 'Search Capture', share: '28%' },
      { name: 'Creator PR', share: '18%' },
      { name: 'Programmatic', share: '10%' }
    ],
    stats: [
      { type: 'date', displayValue: '01.06.2026', label: 'Agency Launch Date', change: '📍 Bhubaneswar, Odisha' },
      { type: 'counter', target: 128, suffix: '%', decimals: 0, label: 'Conversion Growth', change: '↑ 19%' },
      { type: 'counter', target: 0.9, suffix: 'M', decimals: 1, label: 'Weekly Reach', change: '↑ 14%' },
      { type: 'counter', target: 315, suffix: '%', decimals: 0, label: 'ROI Performance', change: '↑ 29%' }
    ]
  },
  '30D': {
    label: 'Last 30 Days',
    bars: [45, 62, 38, 78, 55, 88, 70, 92, 60, 84],
    channels: [
      { name: 'Paid Social', share: '42%' },
      { name: 'Search Capture', share: '26%' },
      { name: 'Creator PR', share: '21%' },
      { name: 'Programmatic', share: '11%' }
    ],
    stats: [
      { type: 'date', displayValue: '01.06.2026', label: 'Agency Launch Date', change: '📍 Bhubaneswar, Odisha' },
      { type: 'counter', target: 156, suffix: '%', decimals: 0, label: 'Conversion Growth', change: '↑ 24%' },
      { type: 'counter', target: 2.4, suffix: 'M', decimals: 1, label: 'Audience Reach', change: '↑ 18%' },
      { type: 'counter', target: 340, suffix: '%', decimals: 0, label: 'ROI Performance', change: '↑ 36%' }
    ]
  },
  '90D': {
    label: 'Last 90 Days',
    bars: [38, 49, 54, 67, 73, 79, 82, 88, 91, 96],
    channels: [
      { name: 'Paid Social', share: '39%' },
      { name: 'Search Capture', share: '29%' },
      { name: 'Creator PR', share: '22%' },
      { name: 'Programmatic', share: '10%' }
    ],
    stats: [
      { type: 'date', displayValue: '01.06.2026', label: 'Agency Launch Date', change: '📍 Bhubaneswar, Odisha' },
      { type: 'counter', target: 214, suffix: '%', decimals: 0, label: 'Conversion Growth', change: '↑ 41%' },
      { type: 'counter', target: 7.8, suffix: 'M', decimals: 1, label: 'Quarterly Reach', change: '↑ 32%' },
      { type: 'counter', target: 392, suffix: '%', decimals: 0, label: 'ROI Performance', change: '↑ 48%' }
    ]
  },
  YTD: {
    label: 'Year To Date',
    bars: [32, 44, 51, 63, 71, 76, 85, 89, 94, 98],
    channels: [
      { name: 'Paid Social', share: '41%' },
      { name: 'Search Capture', share: '25%' },
      { name: 'Creator PR', share: '24%' },
      { name: 'Programmatic', share: '10%' }
    ],
    stats: [
      { type: 'date', displayValue: '01.06.2026', label: 'Agency Launch Date', change: '📍 Bhubaneswar, Odisha' },
      { type: 'counter', target: 284, suffix: '%', decimals: 0, label: 'Conversion Growth', change: '↑ 52%' },
      { type: 'counter', target: 24.5, suffix: 'M', decimals: 1, label: 'Total Reach', change: '↑ 64%' },
      { type: 'counter', target: 425, suffix: '%', decimals: 0, label: 'ROI Performance', change: '↑ 59%' }
    ]
  }
};

export const PROCESS_STEPS = [
  { num: '01', title: 'Research', description: 'Deep-dive audience and market analysis' },
  { num: '02', title: 'Strategy', description: 'Data-backed campaign architecture' },
  { num: '03', title: 'Creative Design', description: 'World-class visuals and messaging' },
  { num: '04', title: 'Campaign Launch', description: 'Multi-channel go-to-market execution' },
  { num: '05', title: 'Performance Opt.', description: 'Continuous A/B testing & refinement' }
];

export const CASE_FILTERS = ['All', 'SaaS & AI', 'Luxury & E-com', 'Brand Growth'];

export const CASES = [
  {
    id: 'technova',
    client: 'TechNova',
    filterGroup: 'SaaS & AI',
    badge: '+240%',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    alt: 'TechNova SaaS analytics dashboard campaign preview',
    description: 'SaaS platform that achieved 3x lead generation through our full-funnel strategy.',
    tags: ['B2B', 'SaaS', 'Lead Gen'],
    category: 'Case Study · B2B SaaS',
    quote: '“Nexovate transformed our acquisition funnel in 60 days—pipeline quality doubled overnight.” — VP Growth, TechNova',
    fullSummary: 'We rebuilt TechNova’s demand-generation engine across LinkedIn, programmatic display, and interactive product demos, cutting customer acquisition cost by 38% while tripling qualified pipeline.',
    metrics: ['3x Qualified Leads', '-38% CAC', '+240% Pipeline Growth']
  },
  {
    id: 'luxe-beauty',
    client: 'Luxe Beauty',
    filterGroup: 'Luxury & E-com',
    badge: '+185%',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    alt: 'Luxe Beauty creator-led product launch visual',
    description: 'Premium beauty brand that broke sales records with our influencer-driven campaign.',
    tags: ['Beauty', 'Influencer', 'E-com'],
    category: 'Case Study · Luxury E-Commerce',
    quote: '“Our fastest sell-out drop in company history, driven by cohesive creator storytelling.” — Founder, Luxe Beauty',
    fullSummary: 'Partnered with 60+ tier-1 beauty creators for a synchronized 14-day drop campaign paired with shoppable short-form video ads and retargeting funnels.',
    metrics: ['+185% Launch Revenue', '4.6x Creator ROAS', '18M Organic Impressions']
  },
  {
    id: 'greenfuture',
    client: 'GreenFuture',
    filterGroup: 'Brand Growth',
    badge: '+312%',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    alt: 'GreenFuture modern clean-tech brand workspace',
    description: 'Eco-tech startup that dominated their market with our brand positioning strategy.',
    tags: ['Tech', 'Sustainability', 'Branding'],
    category: 'Case Study · Brand Positioning',
    quote: '“From stealth clean-tech to category leader in one quarter.” — CEO, GreenFuture',
    fullSummary: 'Crafted GreenFuture’s category-defining narrative, visual identity, and Series A PR rollout—turning a complex climate-tech product into an iconic consumer movement.',
    metrics: ['+312% Brand Search', '28 Tier-1 Press Hits', '2.1x Enterprise Inquiries']
  },
  {
    id: 'kinetix-ai',
    client: 'Kinetix AI',
    filterGroup: 'SaaS & AI',
    badge: '+410%',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    alt: 'Kinetix AI developer platform launch campaign',
    description: 'AI developer platform scaled from beta waitlist to 120K active teams globally.',
    tags: ['AI', 'Developer', 'GTM'],
    category: 'Case Study · AI Product GTM',
    quote: '“Their product launch film and technical PR drove 45,000 signups in week one.” — Head of Marketing, Kinetix AI',
    fullSummary: 'Orchestrated a global launch film, developer advocacy partnerships, and automated search + social retargeting across North America, Europe, and APAC.',
    metrics: ['120K Active Teams', '+410% Organic Signups', '4.2x Launch ROAS']
  }
];

export const PR_ITEMS = [
  {
    source: 'Forbes',
    title: 'Brand of the Year Feature',
    subtitle: 'How Nexovate Media is reshaping modern marketing',
    image: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80',
    alt: 'Editorial publication layout representing Forbes feature',
    category: 'Press Feature · Forbes',
    fullSummary: 'An in-depth editorial profile highlighting how Nexovate Media blends real-time predictive media buying with cinema-grade creative direction for high-growth brands.',
    metrics: ['4.2M Article Readers', 'Global Syndication', 'Executive Thought Leadership']
  },
  {
    source: 'TechCrunch',
    title: 'AI Marketing Breakthrough',
    subtitle: 'Predictive analytics in advertising',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
    alt: 'Technology team collaborating on AI marketing platform',
    category: 'Press Feature · TechCrunch',
    fullSummary: 'Coverage of Nexovate Media’s predictive creative-scoring pipeline that forecasts ad fatigue and reallocates budgets before ROAS dips.',
    metrics: ['2.8x Engagement Lift', '34% Lower Ad Waste', 'Featured Startup Stack']
  },
  {
    source: 'Vogue',
    title: 'Luxury Brand Campaign',
    subtitle: 'Redefining premium storytelling',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    alt: 'Luxury editorial campaign photography',
    category: 'Press Feature · Vogue',
    fullSummary: 'Editorial spotlight on our sensory visual direction and omnichannel launch event for luxury lifestyle and beauty labels.',
    metrics: ['12M Campaign Reach', '92% Positive Sentiment', 'VIP Launch Activation']
  },
  {
    source: 'Bloomberg',
    title: 'Marketing Industry Report',
    subtitle: 'Data-driven campaign insights',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80',
    alt: 'Analyst reviewing marketing performance metrics',
    category: 'Press Feature · Bloomberg',
    fullSummary: 'Analysis of Nexovate Media’s attribution framework demonstrating measurable revenue lift across emerging D2C and enterprise software markets.',
    metrics: ['+156% Conversion Lift', 'Full-Funnel Attribution', 'Q4 Industry Benchmark']
  },
  {
    source: 'AdWeek',
    title: 'Campaign of the Month',
    subtitle: 'Viral strategy behind the launch',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    alt: 'Creative agency strategy workshop',
    category: 'Press Feature · AdWeek',
    fullSummary: 'Behind the scenes of our cross-platform launch playbook that turned a 15-second motion hook into a global social trend.',
    metrics: ['Campaign of the Month', '89K+ Shares', '12M Video Views']
  }
];

export const STUDIO_PROJECTS = [
  {
    tag: 'Brand Identity',
    title: 'Nexus Rebrand',
    subtitle: 'Complete visual identity overhaul for a fintech leader',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
    alt: 'Nexus Rebrand color palette and typography design system',
    category: 'Creative Studio · Brand Identity',
    fullSummary: 'Delivered a modular design system, 3D icon language, motion guidelines, and global brand book across 14 digital touchpoints.',
    metrics: ['40+ Design Tokens', '14 Product Surfaces', '+64% Brand Recall']
  },
  {
    tag: 'Video Campaign',
    title: 'Elements of Motion',
    subtitle: 'Cinematic brand film that garnered 12M views',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d43d?auto=format&fit=crop&w=800&q=80',
    alt: 'Elements of Motion film editing studio timeline',
    category: 'Creative Studio · Video Production',
    fullSummary: 'Directed, shot, and color-graded a flagship 90-second anthem film alongside 18 vertical cutdowns optimized for Reels, Shorts, and connected TV.',
    metrics: ['12M Views', '74% Avg. Watch-Through', '18 Ad Cutdowns']
  },
  {
    tag: 'Web Design',
    title: 'Pixel Perfect',
    subtitle: 'Award-winning website with immersive interactions',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=800&q=80',
    alt: 'Pixel Perfect interactive web interface showcase',
    category: 'Creative Studio · Digital Experience',
    fullSummary: 'Engineered a sub-second interactive product showcase with WebGL particle storytelling and conversion-optimized trial flows.',
    metrics: ['99 Lighthouse Score', '+82% Demo Bookings', 'Site of the Day']
  },
  {
    tag: 'Social Strategy',
    title: 'Viral Engine',
    subtitle: 'Content system producing 3 viral campaigns in 6 months',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
    alt: 'Viral Engine multi-platform social content grid',
    category: 'Creative Studio · Social Growth',
    fullSummary: 'Built a repeatable hook-testing and creator-remix engine that produced three consecutive multi-million-view organic drops.',
    metrics: ['3 Viral Campaigns', '+340% Engagement', '2.4M Reel Views']
  },
  {
    tag: 'Experiential',
    title: 'Immersive Launch',
    subtitle: 'AR-powered product launch event with global reach',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    alt: 'Immersive Launch audience experience',
    category: 'Creative Studio · Experiential',
    fullSummary: 'Blended live stage projection mapping with mobile WebAR activations so remote audiences could unbox the product in real time.',
    metrics: ['45K Live Attendees', '180K AR Scans', 'Global Livestream']
  }
];

export const AI_FEATURES = [
  {
    icon: '🧠',
    title: 'Predictive Analytics',
    description: 'AI forecasts campaign outcomes before you launch'
  },
  {
    icon: '⚡',
    title: 'Automated Optimization',
    description: 'Real-time bid adjustments and audience targeting'
  },
  {
    icon: '🎯',
    title: 'Audience Intelligence',
    description: 'Deep behavioral insights and lookalike modeling'
  }
];

export const AI_QUICK_PROMPTS = [
  {
    prompt: 'Forecast Q3 video ROAS',
    reply: '📈 Predictive model projects 3.6x ROAS when shifting 35% of static display budget into 15s vertical video hooks.'
  },
  {
    prompt: 'Top converting audience segment',
    reply: '🎯 High-intent founders & CMOs aged 26–44 convert 2.4x higher on case-study retargeting flows.'
  },
  {
    prompt: 'Recommend launch channel mix',
    reply: '🚀 Optimal mix: 45% Meta/IG Reels, 30% LinkedIn Demand Gen, 15% Search Capture, 10% Tier-1 Digital PR.'
  }
];

export const SOCIAL_POSTS = [
  {
    icon: '🎬',
    label: '▶ Reel: 2.4M views',
    image: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&w=800&q=80',
    alt: 'Viral brand launch reel preview'
  },
  {
    icon: '📸',
    label: '❤ 89K likes',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80',
    alt: 'Studio photography campaign post'
  },
  {
    icon: '🎵',
    label: '🎵 Trending audio',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=800&q=80',
    alt: 'Audio-led social media campaign'
  },
  {
    icon: '💬',
    label: '💬 12K comments',
    image: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&w=800&q=80',
    alt: 'Community conversation campaign highlight'
  },
  {
    icon: '📊',
    label: '📈 340% engagement',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    alt: 'Social engagement growth analytics chart'
  }
];

export const AWARDS = [
  {
    title: 'Agency of the Year',
    subtitle: 'Marketing Awards 2025',
    image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=400&q=80',
    alt: 'Agency of the Year 2025 trophy'
  },
  {
    title: 'Best Digital Campaign',
    subtitle: 'Global Media Awards 2025',
    image: 'https://images.unsplash.com/photo-1573502269888-5f14984e0748?auto=format&fit=crop&w=400&q=80',
    alt: 'Best Digital Campaign 2025 award'
  },
  {
    title: 'Innovation in AI',
    subtitle: 'Tech Marketing Summit 2024',
    image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=400&q=80',
    alt: 'Innovation in AI 2024 award'
  },
  {
    title: 'Best Brand Strategy',
    subtitle: 'Brand Excellence Awards 2024',
    image: 'https://images.unsplash.com/photo-1573502269888-5f14984e0748?auto=format&fit=crop&w=400&q=80',
    alt: 'Best Brand Strategy 2024 award'
  }
];

export const PRICING_PLANS = [
  {
    id: 'launch-sprint',
    name: 'Launch Sprint',
    badge: '4-Week GTM',
    priceInr: '₹2.5L',
    priceUsd: '$3,200',
    summary: 'Ideal for product drops, seed startups, and high-impact campaign sprints.',
    deliverables: ['Brand Positioning Kit', '6 Short-Form Video Ads', 'Paid Social Launch Setup']
  },
  {
    id: 'growth-engine',
    name: 'Growth Engine',
    badge: 'Most Popular',
    priceInr: '₹6.5L / mo',
    priceUsd: '$7,800 / mo',
    summary: 'Full-funnel creative production, media buying, and weekly AI bid optimization.',
    deliverables: ['Omnichannel Ad Management', 'Creator & PR Seeding', 'Live Attribution Dashboard']
  },
  {
    id: 'enterprise-movement',
    name: 'Enterprise Movement',
    badge: 'Dedicated Pod',
    priceInr: 'Custom',
    priceUsd: 'Custom',
    summary: 'Global brand transformation with film direction, experiential launches, and PR.',
    deliverables: ['Dedicated Creative Pod', 'Tier-1 Media & PR Placements', 'Custom Predictive AI Models']
  }
];
