/**
 * Centralized customer-facing copy for the ParkShare website.
 * Plain, benefit-focused language for drivers, hosts, and housing societies.
 */
export const SITE_COPY = {
  HERO: {
    EYEBROW: 'Safe Gated Parking, Made Simple',
    TITLE: 'Park inside trusted societies. Earn from your empty bay.',
    SUBTITLE:
      'Skip street parking stress and high mall charges. ParkShare connects drivers with verified residential parking spots by the hour, day, or month — with secure payments and easy gate entry.',
    PRIMARY_CTA: 'Find Parking',
    SECONDARY_CTA: 'List Your Spot',
    IMAGE_URL:
      'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1400&q=80',
    IMAGE_ALT: 'Clean modern covered residential parking garage with well-lit bays',
  },
  STATS: [
    { value: '60 sec', label: 'Average time to book a spot' },
    { value: '100%', label: 'Verified listings & hosts' },
    { value: '24/7', label: 'Safety support & SOS help' },
    { value: '12%', label: 'Simple, transparent fee' },
  ],
  HOW_IT_WORKS: {
    SEEKER: [
      {
        step: '01',
        title: 'Search near your destination',
        desc: 'Find gated spots near offices, metros, or markets. Filter by covered bays, car size, EV charging, and hourly, daily, or monthly plans.',
      },
      {
        step: '02',
        title: 'Book with peace of mind',
        desc: 'Reserve Instant Book spots immediately, or send a quick request so the spot owner can confirm your vehicle details.',
      },
      {
        step: '03',
        title: 'Smooth gate entry',
        desc: 'Show your 4-digit check-in code or pass at the society gate and chat directly with the host if you need directions.',
      },
      {
        step: '04',
        title: 'Pay safely & get receipts',
        desc: 'Your payment stays protected until your stay finishes. Extend time anytime and download clean GST receipts for work expenses.',
      },
    ],
    HOST: [
      {
        step: '01',
        title: 'List your bay in minutes',
        desc: 'Pin your spot location, upload 3 clear photos of the entrance and parking space, and add your society entry rules.',
      },
      {
        step: '02',
        title: 'You stay in control',
        desc: 'Turn Instant Book on for effortless income, or review every driver’s vehicle details and trust badge before accepting.',
      },
      {
        step: '03',
        title: 'Set your own schedule',
        desc: 'Rent only during hours your spot is empty. Block dates whenever guests visit, or pause your listing with a single tap.',
      },
      {
        step: '04',
        title: 'Reliable payouts to your bank',
        desc: 'Earnings move straight to your ParkShare wallet after each stay. Withdraw anytime to UPI or your bank account.',
      },
    ],
  },
  FEATURE_BENTO: [
    {
      id: 'escrow',
      tag: 'SAFE PAYMENTS',
      title: 'Protected until checkout',
      desc: 'Every payment is safely held until you confirm your stay — protecting drivers from occupied bays and hosts from missed payouts.',
    },
    {
      id: 'pass',
      tag: 'EASY ENTRY',
      title: 'Digital gate pass & PIN',
      desc: 'Every confirmed booking comes with a unique check-in pass and 4-digit code so society security can welcome you quickly.',
    },
    {
      id: 'chat',
      tag: 'DIRECT CHAT',
      title: 'In-app host messaging',
      desc: 'Message your host directly for tower directions, gate instructions, or timing updates — without sharing personal phone numbers.',
    },
    {
      id: 'ev',
      tag: 'EV FRIENDLY',
      title: 'EV charging ready',
      desc: 'Find residential bays with home chargers and pay fairly for only the charging units you actually use during your stay.',
    },
    {
      id: 'invoice',
      tag: 'EXPENSE READY',
      title: 'Instant GST receipts',
      desc: 'Get clear itemized bills with base rent, charges, and GST breakdown — ideal for daily commuters claiming office reimbursements.',
    },
    {
      id: 'disputes',
      tag: 'SUPPORT & SAFETY',
      title: '24/7 help & protection',
      desc: 'Need urgent help during a stay? Use one-tap SOS support, fair dispute review, and optional incident protection for total confidence.',
    },
  ],
  PLATFORM_PILLARS: [
    {
      name: 'For Daily Drivers',
      summary: 'Reliable, covered parking close to work, metro stations, and shopping districts — at a fraction of commercial parking rates.',
      highlights: ['Hourly, daily & monthly plans', 'Easy stay extensions', 'Waitlist alerts when full'],
    },
    {
      name: 'For Space Owners',
      summary: 'Turn unused daytime or full-time residential parking bays into steady monthly income while keeping full control over your space.',
      highlights: ['Approve drivers before arrival', 'Flexible availability calendar', 'Earnings & demand insights'],
    },
    {
      name: 'For Societies & Teams',
      summary: 'Purpose-built controls that help housing committees stay organized and give office teams reserved parking close to work.',
      highlights: ['Outside-vehicle entry limits', 'Partner society verification', 'Dedicated team parking plans'],
    },
  ],
  HOST_STEPS: [
    {
      num: '01',
      title: 'Pin your spot',
      desc: 'Share your exact parking location so drivers always reach the right gate and tower.',
    },
    {
      num: '02',
      title: 'Add 3 clear photos',
      desc: 'Upload photos of the society gate, bay number, and clearance so drivers know what to expect.',
    },
    {
      num: '03',
      title: 'Quick safety review',
      desc: 'Our trust team reviews every new listing before it goes live to keep the community safe.',
    },
    {
      num: '04',
      title: 'Start earning',
      desc: 'Choose your hourly, daily, and monthly pricing and start welcoming verified drivers.',
    },
  ],
  ENTERPRISE: {
    RWA_TITLE: 'Built for Housing Societies & RWAs',
    RWA_DESC:
      'Partner societies get clear visibility into visiting vehicles, dedicated committee contacts, and strict daily limits on outside cars entering the premises.',
    B2B_TITLE: 'Monthly Parking for Office Teams',
    B2B_DESC:
      'Reserve predictable parking near business hubs for your employees with simple monthly billing and centralized GST invoicing.',
  },
  DEFAULT_FAQS: [
    {
      id: 'default-1',
      category: 'Booking',
      question: 'How do I enter a gated society after booking?',
      answer:
        'Once your booking is confirmed, you receive a digital check-in pass and 4-digit PIN inside the ParkShare app. Show it at the society gate, or chat with your host directly for tower directions.',
      sortOrder: 10,
    },
    {
      id: 'default-2',
      category: 'Hosts',
      question: 'Can I review a driver and their car before approving?',
      answer:
        'Yes. Turn Instant Book off in your listing settings to use Manual Approval. You will see the driver’s name, trust badge, car make/model, color, and plate number before deciding to accept or decline.',
      sortOrder: 11,
    },
    {
      id: 'default-3',
      category: 'Payments',
      question: 'When do hosts receive their earnings?',
      answer:
        'Payments stay safely held until the driver checks out. Once check-out is confirmed (or automatically after 30 minutes), your payout moves to your wallet and can be withdrawn via UPI or bank transfer.',
      sortOrder: 12,
    },
    {
      id: 'default-4',
      category: 'Safety',
      question: 'What if I arrive and my booked spot is occupied?',
      answer:
        'Use the in-app chat or one-tap SOS support right from your booking screen. Our support team will step in immediately and help relocate you or issue a full refund.',
      sortOrder: 13,
    },
  ],
  POLICY_LABELS: {
    seekerGt24Hours: 'Cancel 24+ hours before start',
    seeker2To24Hours: 'Cancel 2–24 hours before start',
    seekerLt2Hours: 'Cancel under 2 hours before start',
    hostCancelAnytime: 'If the host cancels',
    systemUnavailable: 'If the spot is unavailable',
    platformCommissionPercent: 'Host platform fee',
    seekerServiceFeeInr: 'Driver booking fee',
    gstPercent: 'Applicable GST',
    overstayMultiplier: 'Overstay rate multiplier',
    evRatePerKwhInr: 'EV charging rate (per unit)',
    instantPayoutFeePercent: 'Instant payout fee',
  } as Record<string, string>,
  TESTIMONIALS: [
    {
      quote:
        'I used to circle for 20 minutes every morning near my office. Now I park inside a shaded residential society two blocks away with a quick gate PIN.',
      name: 'Rohit Sharma',
      role: 'Daily Commuter',
    },
    {
      quote:
        'Our parking bay sits empty while we are at work. Turning off Instant Book lets me check the car details first, and payouts land cleanly every month.',
      name: 'Priya Nair',
      role: 'Homeowner Host',
    },
    {
      quote:
        'Having entry limits on outside vehicles and clear visitor passes made it easy for our committee to approve ParkShare for interested residents.',
      name: 'Sandeep Kulkarni',
      role: 'RWA Secretary',
    },
  ],
  CONTACT_TOPICS: ['General Question', 'List My Spot', 'Housing Society (RWA)', 'Office / Team Parking'] as const,
  SAFETY_PILLARS: [
    {
      id: 'kyc',
      title: 'ID-Verified Community',
      desc: 'Every host and driver completes identity verification before sharing or booking inside residential premises.',
    },
    {
      id: 'gated',
      title: 'Gated & Shaded Bays',
      desc: 'Park inside approved apartment societies with clear guard check-in passes and optional CCTV coverage.',
    },
    {
      id: 'payments',
      title: 'Protected Payments',
      desc: 'Your booking amount stays safely held until check-out is confirmed — zero guesswork or cash hassles.',
    },
    {
      id: 'support',
      title: 'Rapid Support & Protection',
      desc: 'One-tap in-app help, transparent dispute resolution, and host protection if anything unexpected happens.',
    },
  ],
  NEIGHBORHOODS: [
    {
      name: 'Mohali',
      area: 'Sector 70 & IT Corridor',
      status: 'LIVE' as const,
      query: 'Mohali',
      tag: 'Covered & EV-ready bays',
    },
    {
      name: 'Bhusawal',
      area: 'Office & Station Hub',
      status: 'LIVE' as const,
      query: 'Bhusawal',
      tag: 'Daily & monthly spots',
    },
    {
      name: 'Noida',
      area: 'Sector 62 & Electronic City',
      status: 'SOON' as const,
      query: '',
      tag: 'Society onboarding open',
    },
    {
      name: 'Gurugram',
      area: 'DLF Cyber City & Golf Course',
      status: 'SOON' as const,
      query: '',
      tag: 'Early host waitlist',
    },
  ],
} as const;
