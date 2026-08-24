import { Director, ServiceItem, PortfolioItem, PricingPlan, TestimonialItem, FaqItem } from '../types';

export const DIRECTORS_DATA: Director[] = [
  {
    name: 'SHIVA TOMAR (SHIVA THAKUR)',
    role: 'FOUNDER & CHIEF EXECUTIVE OFFICER',
    badge: 'Founder & Creative Director',
    description: 'Entrepreneur, Digital Creator & Marketer leading creative direction, brand identity architectures, and digital scaling across Shivay Private Limited & Taj Pixel Studio.',
    iconType: 'leadership'
  },
  {
    name: 'KANTI DEVI',
    role: 'DIRECTOR',
    badge: 'Board Governance',
    description: 'Guiding corporate administration, long-term stewardship, and foundational business standards.',
    iconType: 'strategy'
  },
  {
    name: 'ARVIND TOMAR',
    role: 'DIRECTOR',
    badge: 'Operations & Strategy',
    description: 'Overseeing high-velocity project execution, operational excellence, and resource architecture.',
    iconType: 'execution'
  },
  {
    name: 'MADHU DEVI',
    role: '2ND DIRECTOR',
    badge: 'Advisory & Growth',
    description: 'Fostering brand relations, ethical business continuity, and regional market connectivity.',
    iconType: 'growth'
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-dev',
    slug: 'website-development',
    number: '01',
    title: 'WEBSITE DEVELOPMENT',
    shortDesc: 'Premium business websites, landing pages, portfolio websites and modern web experiences.',
    fullDesc: 'We architect lightning-fast, visually striking web experiences built with modern frameworks, high-end responsive architecture, ultra-smooth micro-interactions, and conversion-engineered UX.',
    features: [
      'Custom Corporate & Business Portals',
      'Ultra-Fast Responsive Web Apps',
      'High-Conversion Landing Pages',
      'Interactive 3D Elements & Smooth Micro-animations'
    ],
    deliverables: ['Custom Web Platform', 'Mobile-Perfect UI', 'SEO & Speed Optimization', 'Analytics Setup'],
    tag: 'Digital Architecture',
    iconName: 'Globe',
    accentColor: '#00FF88',
    ogTitle: 'Website Development Services in Agra | Shivay Private Limited',
    ogDescription: 'Architecting ultra-fast Next.js business portals, 3D web applications, and high-converting landing pages. Verified delivery from Tajganj, Agra.',
    ogImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'graphic-design',
    slug: 'graphic-design',
    number: '02',
    title: 'GRAPHIC DESIGN',
    shortDesc: 'Professional logos, social media creatives, posters, banners, brochures and brand assets.',
    fullDesc: 'Pixel-perfect visual design that commands prestige. From vector brand suites to print collateral, our graphic solutions position your brand at the pinnacle of aesthetic excellence.',
    features: [
      'High-Res Commercial Vector Assets',
      'Campaign Banners & Billboards',
      'Brochures, Catalogues & Stationery',
      'Packaging & Product Presentations'
    ],
    deliverables: ['Vector Master Files', 'Print-Ready Formats', 'Digital Social Assets', 'Style Guides'],
    tag: 'Visual Precision',
    iconName: 'Palette',
    accentColor: '#00F0FF',
    ogTitle: 'Graphic Design & Corporate Visual Collateral | Shivay Private Limited',
    ogDescription: 'Bespoke vector logos, luxury brochures, social media creative suites, billboards & product packaging engineered by Shivay Private Limited.',
    ogImage: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'social-media',
    slug: 'social-media-marketing',
    number: '03',
    title: 'SOCIAL MEDIA MARKETING',
    shortDesc: 'Creative content, advertising campaigns and social media growth strategies.',
    fullDesc: 'Transform passive viewers into dedicated clients. We manage end-to-end social media presence, designing bespoke visual feeds, algorithmic growth loops, and brand storytelling.',
    features: [
      'Curated Aesthetic Feed Strategy',
      'Viral Content Calendar & Copywriting',
      'Community Engagement & Growth Systems',
      'High-ROI Paid Advertising Frameworks'
    ],
    deliverables: ['Monthly Content Grid', 'Creative Copy & Reels', 'Audience Analytics', 'Growth Reports'],
    tag: 'Audience Amplification',
    iconName: 'Share2',
    accentColor: '#00FF88',
    ogTitle: 'Social Media Marketing & Viral Growth | Shivay Private Limited',
    ogDescription: 'Aesthetic Instagram feeds, viral 4K reel editing, organic audience amplification & Meta ads managed by Agra top creative agency.',
    ogImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'video-animation',
    slug: 'video-and-animation',
    number: '04',
    title: 'VIDEO & ANIMATION',
    shortDesc: 'Promotional videos, motion graphics, reels and animated brand content.',
    fullDesc: 'Cinematic storytelling with cinematic visual pacing, 3D motion graphics, commercial color grading, and dynamic reel compositions that captivate digital audiences instantly.',
    features: [
      'Commercial Brand Videos & Teasers',
      '3D Motion Graphics & Kinetic Typography',
      'Social Media Reels & Shorts Production',
      'Sound Design & Cinematic Color Grading'
    ],
    deliverables: ['4K Final Master Renders', 'Vertical Reel Cuts', 'Motion Logo Stings', 'Raw Asset Archives'],
    tag: 'Motion & Cinema',
    iconName: 'Video',
    accentColor: '#00F0FF',
    ogTitle: '4K Video Production & 3D Motion Graphics | Shivay Private Limited',
    ogDescription: 'Commercial brand films, 3D product animations, cinematic reel editing, and kinetic typography that captivates audiences worldwide.',
    ogImage: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'real-estate',
    slug: 'real-estate-marketing',
    number: '05',
    title: 'REAL ESTATE MARKETING',
    shortDesc: 'Premium property marketing, real estate creatives, landing pages and digital campaigns.',
    fullDesc: 'Specialized luxury real estate digital positioning. We create property landing showcases, walk-through video packages, and targeted buyer acquisition funnels for developers & agencies.',
    features: [
      'Luxury Property Presentation Portals',
      'Architectural 3D Visual Assets & Walkthroughs',
      'High-Ticket Investor Lead Generation',
      'Comprehensive Project Brochures & Creatives'
    ],
    deliverables: ['Project Micro-sites', 'Lead Generation Ads', 'Architectural Walkthroughs', 'Investor Decks'],
    tag: 'High-Ticket Real Estate',
    iconName: 'Building2',
    accentColor: '#00FF88',
    ogTitle: 'Luxury Real Estate Marketing & 3D Walkthroughs | Shivay Private Limited',
    ogDescription: 'High-ticket property presentation portals, 3D architectural renders, highway billboard campaigns & verified investor acquisition in Agra.',
    ogImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'brand-identity',
    slug: 'brand-identity',
    number: '06',
    title: 'BRAND IDENTITY',
    shortDesc: 'Logo design, visual identity, brand guidelines and premium corporate branding.',
    fullDesc: 'A cohesive, indelible corporate persona. We define the color psychology, typography systems, bespoke crests, and comprehensive brand books that define market leaders.',
    features: [
      'Iconic Bespoke Logo Systems',
      'Comprehensive Brand Style Guides',
      'Corporate Color & Typography Architecture',
      'Digital & Print Brand Kits'
    ],
    deliverables: ['Brand Manual Book', 'Vector Logo Suite', 'Typography Palette', 'Social Brand Kit'],
    tag: 'Iconic Brand Design',
    iconName: 'Sparkles',
    accentColor: '#00F0FF',
    ogTitle: 'Corporate Brand Identity & Guidelines | Shivay Private Limited',
    ogDescription: 'Iconic brand crests, color psychology, luxury typography architecture and complete brand manual books that position market leaders.',
    ogImage: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'personal-brand',
    slug: 'personal-brand-architecture',
    number: '07',
    title: 'PERSONAL BRAND',
    shortDesc: 'Professional personal-brand websites, social profiles and visual identity.',
    fullDesc: 'Position executives, creators, consultants, and founders as authority figures in their niche through tailored digital presence, media kits, and luxury personal web destinations.',
    features: [
      'Signature Founder & Executive Websites',
      'Thought-Leadership Social Presence',
      'Keynote & Press Media Kits',
      'Personal Logo & Signature Crest Design'
    ],
    deliverables: ['Signature Website', 'Press Media Kit', 'Social Header Suite', 'Brand Strategy Doc'],
    tag: 'Executive Authority',
    iconName: 'UserCheck',
    accentColor: '#00FF88',
    ogTitle: 'Executive Personal Brand Architecture | Shivay Private Limited',
    ogDescription: 'Signature founder websites, press media kits, authority social branding, and visual identity for leaders and innovators.',
    ogImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'digital-ads',
    slug: 'digital-advertising',
    number: '08',
    title: 'DIGITAL ADVERTISING',
    shortDesc: 'Creative advertising campaigns designed to generate attention and leads.',
    fullDesc: 'Data-driven paid media execution on Google, Meta, and niche display networks engineered to maximize return on ad spend (ROAS) and deliver pre-qualified client inquiries.',
    features: [
      'High-Converting Creative Ad Assets',
      'Precision Demographic & Geotargeting',
      'A/B Creative Optimization & Retargeting',
      'Direct WhatsApp Lead Routing Pipelines'
    ],
    deliverables: ['Ad Creative Variations', 'Campaign Dashboard', 'Lead Gen Funnels', 'Performance Audits'],
    tag: 'Performance Marketing',
    iconName: 'Flame',
    accentColor: '#00F0FF',
    ogTitle: 'High-ROI Paid Advertising & Funnel Engineering | Shivay Private Limited',
    ogDescription: 'Targeted Google Ads, Meta advertising, conversion funnels & automated WhatsApp lead routing delivering verified business ROI.',
    ogImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop'
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'port-1',
    category: 'Branding',
    title: 'Graphic & Brand Identity Design Architecture',
    clientType: 'Creative Studio & Brand Engineering',
    clientName: 'Taj Pixel Studio Agra',
    duration: '2 Weeks Sprint',
    description: 'Precision brand identity system with technical geometric drafting grids, golden ratio proportions, custom typography hierarchy, and curated warm-ochre to obsidian color swatch palettes.',
    impactMetrics: 'Complete 60-Page Brand Style Manual',
    tags: ['Technical Blueprint', 'Golden Ratio', 'Color Grading', 'Brand Manual'],
    gradient: 'from-slate-950 via-neutral-900 to-amber-950',
    aspect: 'aspect-video',
    imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1200&auto=format&fit=crop',
    colorPalette: ['#0A192F', '#0052FF', '#D4AF37', '#F3E5AB', '#1E293B'],
    techSpec: 'Vector EPS • CMYK & RGB • 600DPI Print • Figma Design System',
    gallery: [
      'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1200&auto=format&fit=crop'
    ],
    scope: [
      'Mathematical Vector Geometry & Trishul Crest Architecture',
      'Editorial Typography Pairing (Playfair & Inter Display)',
      'Dark & Light Mode Stationery & Corporate Merchandise',
      'Vector Logo Suite in 8 Global Aspect Formats'
    ]
  },
  {
    id: 'port-2',
    category: 'Video & Animation',
    title: 'Cinematic Video Editing & High-Retention Reels',
    clientType: 'Post-Production & 4K VFX Motion Studio',
    clientName: 'Shivay Media Productions',
    duration: '24-48H Express Turnaround',
    description: 'Ultra-modern 4K color grading, dynamic audio waveform synchronization, cinematic filmstrip cuts, precision speed ramping, and high-retention animated subtitle graphics designed for viral engagement.',
    impactMetrics: '3.4M+ Combined Reel Reach',
    tags: ['4K DaVinci Grade', 'Sound FX Sync', 'Dynamic Captions', 'Filmstrip Cuts'],
    gradient: 'from-slate-950 via-blue-950 to-neutral-900',
    aspect: 'aspect-video',
    imageUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop',
    colorPalette: ['#030712', '#0066FF', '#00F0FF', '#38BDF8', '#0F172A'],
    techSpec: 'Apple ProRes 4444 • 4K 60FPS • LUT Color Grade • 9:16 Vertical & 16:9 Cinema',
    gallery: [
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop'
    ],
    scope: [
      'Custom Cinematic Color Grading (Teal & Orange / Film Emulation)',
      'Sound FX Engineering & Multitrack Beat Syncing',
      'Kinetic Motion Graphics & Animated Typography',
      'Batch 30-Reel Monthly Social Production Pipeline'
    ]
  },
  {
    id: 'port-3',
    category: 'Commercial Shoot',
    title: 'Commercial & Luxury Product Photography',
    clientType: 'Studio Staging & Editorial Retouching',
    clientName: 'Shivay Luxury Commercials',
    duration: '5 Days Turnaround',
    description: 'High-end commercial product staging featuring architectural podiums, studio key light diffusion, cosmetic glass textures, warm neutral stone palettes, and editorial typography overlays.',
    impactMetrics: 'High-Conversion E-Commerce Imagery',
    tags: ['Architectural Podiums', 'Studio Key Light', 'Luxury Retouching', 'Cosmetics'],
    gradient: 'from-stone-900 via-neutral-900 to-amber-950',
    aspect: 'aspect-video',
    imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
    colorPalette: ['#1C1917', '#78716C', '#D6D3D1', '#E7E5E4', '#F5F5F4'],
    techSpec: 'Phase One 100MP • Strobes & Diffusers • Focus Stacking • 300DPI Packshot',
    gallery: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop'
    ],
    scope: [
      'High-Key & Moody Low-Key Studio Lighting Setups',
      'Multi-Angle Cosmetic & Fragrance Bottle Staging',
      'Frequency Separation & Texture Post-Production',
      'Amazon, Shopify & Print-Ready Billboard Exports'
    ]
  },
  {
    id: 'port-4',
    category: 'UI/UX Design',
    title: 'Modern Website UI/UX Design System',
    clientType: 'Digital Experience & Web Architecture',
    clientName: 'Shivay Enterprise Platforms',
    duration: '3 Weeks Delivery',
    description: 'Modular dark-mode and warm neutral web UI layout system with floating glass component cards, high-contrast typography, interactive prototype interactions, and responsive multi-device previews.',
    impactMetrics: '99.8% Speed & 4.2x Lead Conversion',
    tags: ['Bento Grid UI', 'Glassmorphism', 'Figma Prototype', 'Responsive Web'],
    gradient: 'from-slate-950 via-slate-900 to-blue-950',
    aspect: 'aspect-video',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    colorPalette: ['#0B0F17', '#0052FF', '#38BDF8', '#64748B', '#F8FAFC'],
    techSpec: 'Figma Auto-Layout • Tailwind CSS Tokens • Full Mobile & Desktop Breakpoints',
    gallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop'
    ],
    scope: [
      'High-Conversion Hero Section & Bento Features Grid',
      'Interactive Case Study Modals & Lead Funnels',
      'Clean Typography Tokens & Micro-Interactions',
      'Complete Mobile iOS & Android UI App Views'
    ]
  },
  {
    id: 'port-5',
    category: 'Social Media',
    title: 'Social Media Campaign & Aesthetic Feeds',
    clientType: 'Influencer & D2C Growth Agency',
    clientName: 'Taj Pixel Studio Digital Agency',
    duration: 'Monthly Retainer Model',
    description: 'High-fashion aesthetic grid curation, multi-slide educational carousels, cohesive story templates, and targeted conversion ad creatives engineered to capture user attention within 0.8 seconds.',
    impactMetrics: '480% Social Engagement Surge',
    tags: ['Grid Architecture', 'Story Carousels', 'Paid Ad Creative', 'Viral Hooks'],
    gradient: 'from-neutral-950 via-slate-900 to-indigo-950',
    aspect: 'aspect-video',
    imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop',
    colorPalette: ['#18181B', '#E11D48', '#3B82F6', '#A1A1AA', '#FAFAFA'],
    techSpec: '1080x1350 Carousel • 1080x1920 Stories • Meta Ads Verified Specs',
    gallery: [
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop'
    ],
    scope: [
      '30-Post Curated Harmonious Grid Architecture',
      'High-Converting Meta & Instagram Paid Ad Sets',
      'Engaging Carousel Slide Storytelling & Typography',
      'Weekly Performance Analytics & A/B Creative Testing'
    ]
  },
  {
    id: 'port-6',
    category: 'Real Estate',
    title: 'Shivay Highway Billboard & Real Estate Campaign',
    clientType: 'Outdoor Media & Property Developers',
    clientName: 'Shivay Private Limited (SPL)',
    duration: '3 Weeks Delivery',
    description: 'Monumental highway gantry unipole billboard campaign establishing the 3 core business wings: Real Estate Infrastructure, Graphic & Brand Design, and High-Performance Social Media Growth.',
    impactMetrics: '85,000+ Daily Highway Commuters',
    tags: ['Highway Unipole', 'Architectural Renders', 'Corporate Shield', 'Agra Office'],
    gradient: 'from-blue-950 via-slate-900 to-indigo-950',
    aspect: 'aspect-video',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    colorPalette: ['#0A192F', '#0052FF', '#D4AF37', '#64748B', '#FFFFFF'],
    techSpec: '40x20ft Unipole Scale • Ultra-HD Vector Artwork • Weatherproof Vinyl Proof',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop'
    ],
    scope: [
      'Massive Scale Billboard Visual Architecture',
      'Photorealistic 3D Multi-Storey Building Renders',
      'Direct WhatsApp & Agra Office Contact Integration',
      'Citywide Hoarding & Gantry Standard Guidelines'
    ]
  },
  {
    id: 'port-7',
    category: 'Personal Brand',
    title: 'Shiva Tomar - Executive Monolith & Personal Brand Suite',
    clientType: 'Founder & Creative Director Profile',
    clientName: 'Shiva Tomar (Founder & CEO)',
    duration: 'Ongoing Authority Presence',
    description: 'Cinematic personal brand visual suite featuring 3D metallic typography monoliths, executive leather armchair studio portraits, grunge red-and-white editorial posters, and founder thought leadership assets.',
    impactMetrics: 'Signature Authority Brand Profile',
    tags: ['Executive Throne', '3D Monolith Lettering', 'Founder EPK', 'Media Kit'],
    gradient: 'from-slate-900 via-blue-900 to-indigo-950',
    aspect: 'aspect-video',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
    colorPalette: ['#0F172A', '#0052FF', '#DC2626', '#E2E8F0', '#020617'],
    techSpec: '3D Maya/Blender Monolith • 8K Portrait Retouching • Editorial Press Ready',
    gallery: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop'
    ],
    scope: [
      '3D Metallic Lettering with Embedded Portrait Windows',
      'Executive Leadership Media Kit & Bio Deck',
      'Speaker & Podcast Appearance Banner Suite',
      'Personal Social Authority Content Strategy'
    ]
  },
  {
    id: 'port-8',
    category: 'Branding',
    title: 'Taj Pixel Studio - Luxury Emerald & Gold Taj Mahal Emblem',
    clientType: 'Fine Arts & Digital Crafts Wing',
    clientName: 'Taj Pixel Studio Agra',
    duration: '2.5 Weeks Delivery',
    description: 'Exquisite architectural crest fusing the geometric symmetry of the Taj Mahal with emerald green marble textures and warm brushed gold outlines ("We Design Your Dreams Digitally"). Includes dark luxury mockups.',
    impactMetrics: 'Agra Premier Luxury Design Emblem',
    tags: ['Luxury Crest', 'Taj Mahal Geometry', 'Emerald & Gold', 'Fine Arts'],
    gradient: 'from-emerald-950 via-slate-900 to-black',
    aspect: 'aspect-video',
    imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop',
    colorPalette: ['#064E3B', '#D4AF37', '#0A192F', '#047857', '#FEF3C7'],
    techSpec: 'Vector Geometry • Gold Foil Stamp Ready • Ultra-Wide Web Banner (3840x1600)',
    gallery: [
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop'
    ],
    scope: [
      'Taj Mahal Symmetrical Vector Architecture',
      'Emerald Green & Brushed Gold Metallic Foils',
      'Luxury Merchandise Mockups (Mugs, Stationery, Caps)',
      'Dark Royal Header Banner & Social Assets'
    ]
  }
];

export const PRICING_DATA: PricingPlan[] = [
  {
    id: 'tier-starter',
    tier: 'STARTER',
    targetAudience: 'Ideal for startups, local businesses & creators wanting high-end branding at an honest rate.',
    priceInr: '₹2,499',
    originalPriceInr: '₹5,499',
    priceUsd: '$35',
    savingsBadge: '55% OFF LAUNCH OFFER',
    trustBadge: '100% Trust • 0 Hidden Charges',
    features: [
      '3 High-Resolution Vector Logo Concepts',
      '5 Social Media Post Creatives (1:1 & 9:16)',
      'Digital Business Card & Letterhead Mockup',
      'All Source Vector Files (AI, SVG, PNG, PDF)',
      'Direct WhatsApp Click-to-Chat Setup',
      '2 Rounds of Precision Revisions Included'
    ],
    deliverablesSummary: 'Complete foundational digital starter package ready for instant market launch.',
    turnaroundTime: '3 – 5 Business Days'
  },
  {
    id: 'tier-pro',
    tier: 'PRO',
    targetAudience: 'For growing businesses ready to scale brand presence, video reels, and client conversions.',
    priceInr: '₹6,999',
    originalPriceInr: '₹14,999',
    priceUsd: '$89',
    savingsBadge: '💯 MOST POPULAR VALUE',
    trustBadge: '100% Satisfaction & Milestone Trust',
    highlight: true,
    badge: '💯 BEST SELLER',
    features: [
      'Full Brand Identity System & Typography Guide',
      '10 High-Conversion Social Media Creatives',
      '2 4K Cinematic Reels / Video Edits with Sound Sync',
      'High-Speed Responsive 1-Page Landing Micro-Site',
      'E-Commerce / Service Mockup Presentation Deck',
      'Google My Business & SEO Meta Tag Configuration',
      'Dedicated Creative Direction & Direct WhatsApp SLA'
    ],
    deliverablesSummary: 'End-to-end digital firepower for brands scaling their market footprint.',
    turnaroundTime: '7 – 10 Business Days'
  },
  {
    id: 'tier-elite',
    tier: 'ELITE',
    targetAudience: 'For established enterprises, luxury brands & real estate firms seeking total market dominance.',
    priceInr: '₹14,999',
    originalPriceInr: '₹32,999',
    priceUsd: '$189',
    savingsBadge: '💯 100% COMPLETE SUITE',
    trustBadge: '100% Director Managed • Unlimited Revisions',
    badge: 'ENTERPRISE LUXURY',
    features: [
      'Bespoke Multi-Page Custom Web Application / Portal',
      'Complete Omnichannel Brand Guidelines Book (40+ Pgs)',
      'Full 30-Day Social Media Creative Grid & Ad Funnels',
      'Commercial Product Shoot Post-Production / 4K Motion Reel',
      'Real Estate / High-Ticket Investor Pitch Presentations',
      'Automated Lead Routing to CRM & WhatsApp Dashboard',
      'Direct 1-on-1 Strategic Advisory with Shiva Tomar'
    ],
    deliverablesSummary: 'Uncompromising bespoke luxury digital engineering tailored for market dominance.',
    turnaroundTime: '12 – 16 Business Days'
  }
];

export const AGRA_HERITAGE_POINTS = [
  {
    title: 'Agra Digital Innovation',
    subtitle: 'From the City of Timeless Monuments',
    description: 'Agra is world-renowned for timeless precision, sublime geometry, and enduring craft. Shivay Private Limited channels this historic standard into cutting-edge digital code and modern luxury aesthetics.'
  },
  {
    title: 'The Mahadev Philosophy',
    subtitle: 'Strength, Vision & Infinite Potential',
    description: 'Inspired by the profound cosmic energy and focus of Lord Shiva (Shivay), our agency approaches every project with absolute dedication, clarity of purpose, and relentless creative power.'
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    clientName: 'Rajesh Agarwal',
    clientRole: 'Managing Director & Founder',
    businessName: 'The Grand Imperial Heritage Agra & Suites',
    location: 'Fatehabad Road, Agra',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    serviceCategory: 'Web & Video Production',
    reviewText: 'Shivay Private Limited completely transformed our heritage hotel web booking portal and Instagram reels. The interactive 3D tour and video campaign increased our direct tourist bookings by 180% without hefty OTA commissions.',
    verified: true,
    metric: '+180% Direct Bookings'
  },
  {
    id: 'test-2',
    clientName: 'Dr. Neha Verma',
    clientRole: 'Founder & Lead Orthodontist',
    businessName: 'Verma Aesthetic Dental Hospital',
    location: 'Kamla Nagar, Agra',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    serviceCategory: 'UI/UX & Social Media',
    reviewText: 'The branding, modern clean UI website, and digital lead ads engineered by Shiva Tomar and his team are extraordinary. We receive genuine patient inquiries daily on WhatsApp with zero technical friction.',
    verified: true,
    metric: '35+ Inquiries / Week'
  },
  {
    id: 'test-3',
    clientName: 'Vikramaditya Chauhan',
    clientRole: 'Executive Director',
    businessName: 'Chauhan Infra & Prime Properties',
    location: 'Sanjay Place & Inner Ring Road, Agra',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    serviceCategory: 'Real Estate & Billboard Design',
    reviewText: 'For our 15-acre luxury residential project, the highway unipole 3D renders and multi-page investor pitch deck designed by SPL set a new benchmark in Agra. Pure corporate luxury and speed.',
    verified: true,
    metric: '₹14Cr Project Velocity'
  },
  {
    id: 'test-4',
    clientName: 'Ankit Goyal',
    clientRole: 'Co-Founder',
    businessName: 'Agra Leather & Footwear Exports (ALFE)',
    location: 'Sikandra Industrial Area, Agra',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    serviceCategory: 'Brand Identity & Catalogues',
    reviewText: '100% honest pricing (the ₹6,999 Pro Pack delivered 10x ROI value), lightning-fast 5-day delivery, and zero hidden charges. Shiva Tomar personally ensured all international catalogue standards were surpassed.',
    verified: true,
    metric: '100% Trust Certified'
  },
  {
    id: 'test-5',
    clientName: 'Pooja Sharma',
    clientRole: 'Creative Director',
    businessName: 'Riwayat Luxury Ethnic Wear',
    location: 'Dayalbagh, Agra',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    serviceCategory: '4K Reels & Aesthetic Feed',
    reviewText: 'The Free First Consultation offer gave me immense clarity. Their curated Instagram feed layout and cinematic 4K reel editing gave our ethnic fashion label over 450,000 organic views in month one.',
    verified: true,
    metric: '450K+ Organic Reach'
  }
];

export const FAQS_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'वेबसाइट बनवाने में कितना समय लगता है और पूरी प्रक्रिया क्या है?',
    answer: 'सिंगल-पेज लैंडिंग पेज या पोर्टफोलियो वेबसाइट आमतौर पर 3 से 5 कार्य दिवसों में पूरी तरह लाइव हो जाती है, जबकि मल्टी-पेज कॉर्पोरेट पोर्टल में 7 से 10 दिन लगते हैं। हमारी प्रक्रिया अत्यंत सरल और पारदर्शी है: आवश्यकता चर्चा -> UI/UX मॉकअप -> कोडिंग -> क्लाइंट रिव्यू -> 100% लाइव लॉन्च।',
    category: 'Website'
  },
  {
    id: 'faq-2',
    question: 'क्या पैकेज में डोमेन, हाई-स्पीड होस्टिंग और SSL सिक्योरिटी शामिल है?',
    answer: 'हाँ! हमारे Pro (₹6,999) और Elite (₹14,999) पैकेजेस में 1 वर्ष के लिए फ्री अल्ट्रा-फास्ट क्लाउड होस्टिंग, SSL सर्टिफिकेट, और टेक्निकल सेटअप शामिल होता है। आपको किसी भी अलग टेक्निकल खर्चे की चिंता करने की ज़रूरत नहीं है।',
    category: 'Website'
  },
  {
    id: 'faq-3',
    question: '100% Trust Guarantee और Zero Hidden Charges का क्या मतलब है?',
    answer: 'शिवय प्राइवेट लिमिटेड आगरा की पंजीकृत और पारदर्शी एजेंसी है। जो कीमत हमारे प्लान में लिखी है, वही अंतिम कीमत होती है। कोई छुपा हुआ शुल्क नहीं लिया जाता। साथ ही डिलीवरी समय पर न होने या वादे के अनुसार काम न होने पर 100% समाधान गारंटी है।',
    category: 'Pricing'
  },
  {
    id: 'faq-4',
    question: 'Free First Offer (फर्स्ट प्रोजेक्ट फ्री ऑफर) का लाभ कैसे उठाएं?',
    answer: 'नए क्लाइंट्स के लिए हमारे डायरेक्टर शिवा तोमर की तरफ से पहला सोशल मीडिया क्रिएटिव या 1-ऑन-1 डिजिटल ग्रोथ कंसल्टेशन पूरी तरह मुफ्त (₹0) है। आप सीधे WhatsApp या वेबसाइट के "Free First Offer" बटन पर क्लिक करके इसे क्लेम कर सकते हैं।',
    category: 'General'
  },
  {
    id: 'faq-5',
    question: 'क्या आगरा ऑफिस में व्यक्तिगत (Face-to-Face) मीटिंग संभव है?',
    answer: 'जी हाँ! हमारा मुख्य कॉर्पोरेट हेडक्वार्टर 25/56 बसई खुर्द, ताजगंज, फतेहाबाद रोड, आगरा (282001) पर स्थित है। आप हमारे ऑफिस आकर या अपने व्यावसायिक स्थान पर हमारे साथ व्यक्तिगत स्ट्रेटेजी मीटिंग शेड्यूल कर सकते हैं।',
    category: 'Agra Office'
  },
  {
    id: 'faq-6',
    question: 'पेमेंट की शर्तें (Payment Terms) और माइलस्टोन्स क्या हैं?',
    answer: 'हम 100% माइलस्टोन ट्रस्ट मॉडल पर काम करते हैं: 50% एडवांस प्रोजेक्ट शुरू होने पर और शेष 50% काम पूरा होने और आपके अंतिम अप्रूवल के बाद। आप UPI, Bank Transfer, Google Pay, या PhonePe के माध्यम से सुरक्षित भुगतान कर सकते हैं।',
    category: 'Pricing'
  },
  {
    id: 'faq-7',
    question: 'वेबसाइट बनने के बाद क्या मेंटेनेंस, अपडेट्स और सपोर्ट मिलेगा?',
    answer: 'हाँ, हम अपने सभी क्लाइंट्स को आजीवन 24/7 समर्पित WhatsApp व टेलीफोन सपोर्ट प्रदान करते हैं। इसके अलावा कंटेंट अपडेट्स, सुरक्षा बैकअप और गति अनुकूलन के लिए हमारे पास लचीले मंथली सपोर्ट प्लान्स भी उपलब्ध हैं।',
    category: 'Support'
  }
];

