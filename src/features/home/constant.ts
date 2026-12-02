export const ASSETS = {
  baseUrl: 'https://singleclik.com/api/public/assets/images/web_images/',
  logo: 'https://singleclik.com/api/public/assets/images/web_images/logo.webp',
  mobile: '/hero-phones.webp',
  app: '/app.webp',
  about: 'https://singleclik.com/api/public/assets/images/web_images/about.webp',
  privacy: 'https://singleclik.com/api/public/assets/images/web_images/privacy.webp',
} as const

export const STATS = [
  {
    value: '100+',
    label: 'Categories',
    iconType: 'categories',
    color: 'text-brand bg-brand-softer dark:bg-brand-soft/90',
  },
  {
    value: '100+',
    label: 'Verified Businesses',
    iconType: 'business',
    color: 'text-accent-blue bg-accent-blue-soft dark:bg-accent-blue-soft/90',
  },
  {
    value: '98%',
    label: 'Satisfaction Rate',
    iconType: 'satisfaction',
    color: 'text-accent-orange bg-accent-orange-soft dark:bg-accent-orange-soft/90',
  },
  {
    value: '100%',
    label: 'Secure and Safe',
    iconType: 'shield',
    color: 'text-accent-amber bg-accent-amber-soft dark:bg-accent-amber-soft/90',
  },
] as const

export const ABOUT_PILLARS = [
  {
    title: 'Secure & Private',
    description: 'No numbers shared.',
    icon: 'lock',
    color: 'text-[#4F46E5] bg-[#EEF2FF] dark:bg-indigo-950/60 dark:text-indigo-400',
  },
  {
    title: 'Verified Network',
    description: 'Trusted businesses only.',
    icon: 'shield-check',
    color: 'text-[#10B981] bg-[#ECFDF5] dark:bg-emerald-950/60 dark:text-emerald-400',
  },
  {
    title: 'Built for Everyone',
    description: 'Simple. Fast. Reliable.',
    icon: 'users',
    color: 'text-[#F97316] bg-[#FFF7ED] dark:bg-orange-950/60 dark:text-orange-400',
  },
] as const

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Post an Enquiry',
    description: 'Tell us what service you need.',
    color: 'border-accent-blue text-accent-blue bg-accent-blue-soft',
    badgeBg: 'bg-accent-blue text-white',
    icon: 'file-text',
  },
  {
    step: '02',
    title: 'Businesses Respond',
    description: 'Relevant businesses will receive your enquiry.',
    color: 'border-accent-purple text-accent-purple bg-accent-purple-soft',
    badgeBg: 'bg-accent-purple text-white',
    icon: 'building',
  },
  {
    step: '03',
    title: 'Chat Securely',
    description: 'Discuss details in our built-in chat.',
    color: 'border-accent-green text-accent-green bg-accent-green-soft',
    badgeBg: 'bg-accent-green text-white',
    icon: 'message-circle',
  },
  {
    step: '04',
    title: 'Close the Deal',
    description: 'Finalize and close your enquiry.',
    color: 'border-accent-orange text-accent-orange bg-accent-orange-soft',
    badgeBg: 'bg-accent-orange text-white',
    icon: 'handshake',
  },
  {
    step: '05',
    title: 'No Contact Sharing',
    description: 'Your privacy is always protected.',
    color: 'border-accent-pink text-accent-pink bg-accent-pink-soft',
    badgeBg: 'bg-accent-pink text-white',
    icon: 'shield-check',
  },
] as const

export const PRIVACY_POINTS = [
  'No phone number sharing',
  'Secure in-app communication',
  'Verified businesses you can trust',
  'Faster responses and better results',
  'All enquiries in one place',
] as const

export const FOOTER_SECTIONS = [
  {
    title: 'Navigation',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about-platform' },
      { label: 'Categories', href: '/categories' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { label: 'How It Works', href: '/how-it-works' },
      { label: 'Why Choose', href: '/privacy-trust' },
      { label: 'Review', href: '/testimonials' },
      { label: 'Blogs', href: '/blogs' },
    ],
  },
  {
    title: 'Support & Legal',
    links: [
      { label: 'Join as Business', href: '/join-as-business' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Policy', href: '/privacy-policy' },
    ],
  },
] as const
