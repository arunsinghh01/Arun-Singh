import { ServiceItem, ProcessStep, TechnologyItem, IndustryItem, WhyChooseItem, FAQItem, AppFeature } from './types';

export const servicesData: ServiceItem[] = [
  {
    id: 'custom-dev',
    title: 'Custom Mobile Application Development',
    description: 'Bespoke mobile applications engineered from the ground up to solve your unique business challenges, optimize operations, and create new revenue streams.',
    icon: 'Cpu',
    features: [
      'Tailored business logic integration',
      'Proprietary algorithm implementation',
      'Legacy system synchronization',
      'Scalable microservices architecture'
    ],
    color: 'indigo'
  },
  {
    id: 'ios-dev',
    title: 'iOS App Development',
    description: 'High-performance, elegant, and secure native iOS applications that strictly follow Apple’s Human Interface Guidelines for iPhones, iPads, and wearables.',
    icon: 'Apple',
    features: [
      'Swift & SwiftUI architecture',
      'Apple Pay & CoreML integration',
      'App Store submission & compliance',
      'Widget & Live Activity support'
    ],
    color: 'sky'
  },
  {
    id: 'android-dev',
    title: 'Android App Development',
    description: 'Robust and highly compatible native Android applications developed to run seamlessly across the fragmented Android ecosystem of devices, tablets, and smart TVs.',
    icon: 'Smartphone',
    features: [
      'Kotlin & Jetpack Compose development',
      'Google Play Services & Wallet integration',
      'Material 3 design implementation',
      'Device fragmentation testing'
    ],
    color: 'emerald'
  },
  {
    id: 'cross-platform',
    title: 'Cross-Platform App Development',
    description: 'Cost-effective multi-platform solutions using industry-leading frameworks to deliver single-codebase apps with true native feel and performance.',
    icon: 'Layers',
    features: [
      'React Native & Flutter expertise',
      'Shared codebase (up to 95% reusable)',
      'Consistent multi-platform UI/UX',
      'Faster time-to-market cycle'
    ],
    color: 'amber'
  },
  {
    id: 'cloud-integration',
    title: 'Cloud Integration Services',
    description: 'Empower your mobile application with highly scalable, secure, and resilient cloud backend structures that support heavy user traffic and instant data sync.',
    icon: 'CloudLightning',
    features: [
      'Serverless computing & auto-scaling',
      'Real-time database clustering',
      'AWS, GCP, & Azure deployment',
      'API gateway orchestration'
    ],
    color: 'blue'
  },
  {
    id: 'maintenance-support',
    title: 'App Maintenance & Support',
    description: 'Proactive monitoring, OS compatibility updates, performance tuning, and security patches to ensure your app stays highly optimized and relevant long after launch.',
    icon: 'ShieldCheck',
    features: [
      'SLA-backed 24/7 technical support',
      'Continuous performance tuning',
      'New OS version updates (iOS/Android)',
      'Security vulnerability remediation'
    ],
    color: 'rose'
  }
];

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Requirement Analysis & Research',
    description: 'We dive deep into your business objectives, target audience, and competition to formulate a bulletproof technical strategy and project roadmap.',
    deliverables: ['Detailed SRS Document', 'Technical Architecture Proposal', 'Competitor Analysis Report'],
    timeline: 'Weeks 1-2',
    phase: 'Discovery'
  },
  {
    step: 2,
    title: 'Planning & Wireframing',
    description: 'Mapping out user journeys, application hierarchies, and interactive wireframes to establish a blueprint for the user experience prior to final visual styles.',
    deliverables: ['High-Fidelity Wireframes', 'Interactive User Flow Map', 'Information Architecture Diagram'],
    timeline: 'Weeks 3-4',
    phase: 'Design Blueprint'
  },
  {
    step: 3,
    title: 'UI/UX Design',
    description: 'Crafting pixel-perfect visual styles, responsive layouts, design systems, and animations that convey your brand identity and delight users.',
    deliverables: ['Interactive Figma Prototypes', 'Production-Ready Assets', 'UI Style Guide & Components'],
    timeline: 'Weeks 5-6',
    phase: 'Visual Craft'
  },
  {
    step: 4,
    title: 'Development',
    description: 'Writing clean, documented, and testable code. Front-end engineers build the user interface while back-end teams construct solid API endpoints.',
    deliverables: ['Source Code Repository', 'Staging App Build', 'Backend API Integrations'],
    timeline: 'Weeks 7-12',
    phase: 'Engineering'
  },
  {
    step: 5,
    title: 'Testing & QA',
    description: 'Rigorous manual and automated test execution across dozens of physical iOS & Android devices to eliminate crashes, lag, and security flaws.',
    deliverables: ['Automated Test Suite', 'Comprehensive QA Audit', 'Security Penetration Report'],
    timeline: 'Weeks 13-14',
    phase: 'Quality Gate'
  },
  {
    step: 6,
    title: 'Deployment & App Store Publishing',
    description: 'Navigating the strict review processes of Apple App Store and Google Play Store, managing release tracks, and ensuring seamless store approval.',
    deliverables: ['Live App Store Release', 'ASO Metadata Optimization', 'Production Server Setup'],
    timeline: 'Week 15',
    phase: 'Go-Live'
  },
  {
    step: 7,
    title: 'Maintenance & Continuous Improvement',
    description: 'Post-launch analytics, performance monitoring, addressing user feedback, and rolling out feature enhancements to sustain momentum.',
    deliverables: ['Monthly Performance Reports', 'Vulnerability Updates', 'Incremental Feature Rollouts'],
    timeline: 'Ongoing',
    phase: 'Growth'
  }
];

export const technologyStack: TechnologyItem[] = [
  // Frontend
  { name: 'Swift / SwiftUI', icon: 'Apple', category: 'Frontend', description: 'Native language for modern, performant iOS and iPadOS experiences.', tag: 'iOS Native' },
  { name: 'Kotlin / Compose', icon: 'Smartphone', category: 'Frontend', description: 'Google’s modern language for rich, fluid Android user interfaces.', tag: 'Android Native' },
  { name: 'React Native', icon: 'Layers', category: 'Frontend', description: 'Build native iOS & Android apps with React’s declarative framework.', tag: 'Cross-Platform' },
  { name: 'Flutter', icon: 'Code', category: 'Frontend', description: 'Google’s UI toolkit for compiling beautiful native apps from one codebase.', tag: 'Cross-Platform' },
  
  // Backend
  { name: 'Node.js / Express', icon: 'Server', category: 'Backend', description: 'Highly scalable, asynchronous JavaScript runtime for high-concurrency APIs.', tag: 'Runtime' },
  { name: 'Python / FastAPI', icon: 'Compass', category: 'Backend', description: 'High performance framework optimal for AI integration and rapid server logic.', tag: 'Framework' },
  { name: 'Go (Golang)', icon: 'Activity', category: 'Backend', description: 'Ultra-fast, concurrent language for robust distributed backend microservices.', tag: 'Performance' },
  { name: 'Java / Spring Boot', icon: 'Terminal', category: 'Backend', description: 'Enterprise-grade microservices with top-tier security and thread management.', tag: 'Enterprise' },
  
  // Database
  { name: 'PostgreSQL', icon: 'Database', category: 'Database', description: 'The world’s most advanced open-source relational database for structured integrity.', tag: 'Relational' },
  { name: 'MongoDB', icon: 'FileJson', category: 'Database', description: 'NoSQL document database perfect for rapid schema changes and JSON syncing.', tag: 'NoSQL' },
  { name: 'Redis', icon: 'Zap', category: 'Database', description: 'In-memory data structure store used for low-latency session caching and message brokers.', tag: 'Caching' },
  { name: 'Firebase Firestore', icon: 'Flame', category: 'Database', description: 'Real-time document database with instant synchronization across clients.', tag: 'Real-time' },
  
  // Cloud
  { name: 'AWS (Amazon Web Services)', icon: 'Cloud', category: 'Cloud', description: 'Industry-leading cloud platform offering serverless, compute, and deep security controls.', tag: 'Market Leader' },
  { name: 'Google Cloud Platform', icon: 'CloudLightning', category: 'Cloud', description: 'Cutting-edge AI tools, Kubernetes clusters, and ultra-fast private networks.', tag: 'AI & K8s' },
  { name: 'Microsoft Azure', icon: 'Layers', category: 'Cloud', description: 'Optimized cloud environment for enterprise Microsoft-aligned applications.', tag: 'Hybrid Cloud' },
  { name: 'Docker & Kubernetes', icon: 'Box', category: 'Cloud', description: 'Containerization and container orchestration for resilient, stateless scale.', tag: 'DevOps' }
];

export const whyChooseXcelore: WhyChooseItem[] = [
  {
    title: 'Experienced Developers',
    description: 'Our team comprises elite mobile architects and developers with an average of 6+ years of specialized experience in native and hybrid builds.',
    icon: 'Award',
    stat: '50+',
    label: 'Engineers'
  },
  {
    title: 'Custom Solutions',
    description: 'We do not believe in cookie-cutter templates. Every application is engineered to fit your brand guidelines and business logic perfectly.',
    icon: 'Fingerprint',
    stat: '100%',
    label: 'Bespoke UI'
  },
  {
    title: 'Dedicated Project Manager',
    description: 'Get clear, proactive, and jargon-free updates. Your dedicated manager ensures tasks stay on schedule and communication flows perfectly.',
    icon: 'UserCheck',
    stat: '1-on-1',
    label: 'Support'
  },
  {
    title: 'Agile Development',
    description: 'We follow structured 2-week sprints with comprehensive client reviews, so you always see working builds of your app as we progress.',
    icon: 'GitBranch',
    stat: '2-Wk',
    label: 'Sprints'
  },
  {
    title: 'Fast Delivery',
    description: 'Our component-driven architecture and optimized pipelines enable us to launch market-ready MVP apps within competitive timelines.',
    icon: 'TrendingUp',
    stat: '35%',
    label: 'Faster Launch'
  },
  {
    title: 'Secure Development',
    description: 'Security is baked in from day one. We enforce end-to-end encryption, OAuth2 verification, and OWASP-compliant data storage.',
    icon: 'Lock',
    stat: 'Zero',
    label: 'Breach History'
  },
  {
    title: 'Long-term Support',
    description: 'We stay on board after release, helping you analyze user analytics, handle hardware updates, and roll out exciting updates.',
    icon: 'Calendar',
    stat: '365',
    label: 'Support Plan'
  },
  {
    title: '100% Client Satisfaction',
    description: 'We measure our success by your growth. We are proud of our stellar ratings and long-term partnerships with tech leaders worldwide.',
    icon: 'HeartHandshake',
    stat: '4.9★',
    label: 'Clutch Rating'
  }
];

export const industriesData: IndustryItem[] = [
  {
    name: 'ISVs (Independent Software Vendors)',
    description: 'We help software vendors expand their desktop or web platforms to sleek mobile channels, boosting market reach and customer retention.',
    icon: 'HardDrive',
    caseStudy: 'Expanded a web productivity platform into a synchronized offline-first mobile workspace with 2M+ active downloads.',
    features: ['Multi-tenant databases', 'Offline-first sync systems', 'Cross-platform licensing systems']
  },
  {
    name: 'BFSI (Banking, Financial Services & Insurance)',
    description: 'Secure, high-concurrency architectures that meet strict regulatory standards while delivering user-friendly financial workflows.',
    icon: 'Shield',
    caseStudy: 'Built a secure digital wallet app supporting biometrics, multi-factor auth, and micro-investment tools.',
    features: ['Biometric authentication', 'SOC2 / PCI-DSS compliance', 'Encrypted transaction ledgers']
  },
  {
    name: 'Manufacturing',
    description: 'IoT-enabled mobile dashboards that let facility leaders track equipment output, manage inventory, and receive real-time fault warnings.',
    icon: 'Factory',
    caseStudy: 'Connected tablet-based apps to factory sensors via Bluetooth Low Energy (BLE) to display real-time machine telemetry.',
    features: ['BLE sensor integration', 'Predictive alerts engine', 'Offline shift logging']
  },
  {
    name: 'Fintech',
    description: 'Dynamic budgeting tools, peer-to-peer transfers, asset trading, and transparent loan calculators packaged in intuitive mobile interfaces.',
    icon: 'DollarSign',
    caseStudy: 'Engineered a React Native peer-to-peer lending app that automated risk assessment and instant bank transfers.',
    features: ['Open-banking API integrations', 'Interactive financial charts', 'Fraud pattern recognition']
  },
  {
    name: 'Logistics & Supply Chain',
    description: 'Real-time GPS tracking, optimized driver routes, automated digital proof-of-delivery, and barcode scanning for seamless warehouses.',
    icon: 'Truck',
    caseStudy: 'Created a fleet-tracking iOS & Android application that cut average fuel consumption by 14% via route optimization.',
    features: ['Live map route-tracing', 'Instant digital signatures', 'Intelligent offline cache']
  },
  {
    name: 'Retail & E-commerce',
    description: 'Fast, high-converting shopping apps equipped with AR visualizers, intelligent recommendation systems, and seamless checkout flows.',
    icon: 'ShoppingBag',
    caseStudy: 'Delivered an e-commerce catalog featuring augmented reality virtual try-ons and smart custom checkouts.',
    features: ['Augmented Reality (AR) try-on', 'Push notification segmentation', 'Apple/Google Pay integrations']
  },
  {
    name: 'Travel & Hospitality',
    description: 'Instant reservation finders, keyless hotel entry, personalized travel guides, and real-time flight notifications.',
    icon: 'Compass',
    caseStudy: 'Developed a unified hotel booking application with digital Bluetooth door-unlock and local concierge chat.',
    features: ['BLE keyless lock triggers', 'Live geolocation updates', 'Interactive booking schedules']
  },
  {
    name: 'SaaS (Software as a Service)',
    description: 'Mobile companion apps for cloud services that keep administrators and teams synchronized, offering rich dashboards and task updates.',
    icon: 'Cloud',
    caseStudy: 'Built a slick companion app for a CRM software, keeping remote sales reps updated with real-time customer data.',
    features: ['Real-time push webhooks', 'Multi-tenant workspaces', 'Interactive task boards']
  }
];

export const faqsData: FAQItem[] = [
  {
    category: 'General',
    question: 'How much does it cost to build a mobile application?',
    answer: 'The cost of a mobile application depends on its complexity, the number of target platforms (iOS, Android, or both), integration requirements, and customized features. Basic apps can range from $15,000 to $30,000, while complex enterprise solutions or advanced platforms with custom server infrastructure can range from $40,000 to $100,000+. Use our interactive cost calculator below for a customized projection!'
  },
  {
    category: 'Development',
    question: 'Should I build a native app or a cross-platform app?',
    answer: 'Cross-platform frameworks (like React Native or Flutter) are perfect for 90% of business applications because they allow us to write a single codebase that runs beautifully on both iOS and Android. This reduces initial costs and launch time by up to 40%. However, if your app requires heavy graphic rendering, extensive offline-processing, or hardware-specific sensors, dedicated Native apps (Swift/Kotlin) are the ideal choice.'
  },
  {
    category: 'Process',
    question: 'How long does the mobile app development process take?',
    answer: 'A standard custom mobile app project takes between 12 to 16 weeks from requirements discovery to store launch. Simple MVP apps can be completed in 8 to 10 weeks, while highly integrated enterprise solutions with heavy backend work can take up to 6 months. We break our process into visible 2-week sprints, meaning you’ll see and test working prototypes throughout the process.'
  },
  {
    category: 'Ownership & IP',
    question: 'Who owns the intellectual property and code of the completed app?',
    answer: 'You do! Upon successful completion and settlement of the milestone, 100% of the intellectual property, design source files, server configurations, and repository code are fully transferred to your company. We build transparently on private repositories (e.g., GitHub) from day one, so you have full visibility and access.'
  },
  {
    category: 'Support',
    question: 'How do you handle App Store and Google Play submissions?',
    answer: 'We take care of the entire launch and publishing pipeline! This includes setting up your Apple and Google developer accounts, preparing assets and description cards, optimizing app store tags (ASO), managing beta releases (TestFlight), and guiding the application through the stores’ strict compliance review checklists.'
  },
  {
    category: 'Support',
    question: 'Do you offer post-launch support and security maintenance?',
    answer: 'Absolutely! Mobile operating systems (iOS & Android) update annually, introducing new security protocols and features. We offer custom SLA maintenance packages that include 24/7 crash monitoring, security patching, library updates, and scaling server infrastructure as your user base expands.'
  }
];

export const estimatorFeatures: AppFeature[] = [
  { id: 'auth', name: 'User Authentication', description: 'Email, Google/Apple social login, and biometric FaceID.', costPoints: 2500, timeDays: 8, icon: 'UserCheck' },
  { id: 'push', name: 'Push Notifications', description: 'Segmented user notifications, custom action buttons, and triggers.', costPoints: 1500, timeDays: 4, icon: 'Bell' },
  { id: 'payment', name: 'Payment Integrations', description: 'Stripe, Apple/Google Pay, credit card processing, and invoices.', costPoints: 3000, timeDays: 7, icon: 'CreditCard' },
  { id: 'maps', name: 'Geolocation & Maps', description: 'Live location tracking, routing, and geo-fenced coordinates.', costPoints: 3500, timeDays: 10, icon: 'MapPin' },
  { id: 'chat', name: 'Real-time Chat / Support', description: 'Interactive messaging with media attachments and push triggers.', costPoints: 4000, timeDays: 12, icon: 'MessageSquare' },
  { id: 'offline', name: 'Offline Storage & Sync', description: 'Local database caching with cloud synchronization when online.', costPoints: 3000, timeDays: 9, icon: 'Database' },
  { id: 'ai', name: 'AI Integration (Gemini/ML)', description: 'Smart assistant, content summarization, and speech recognition.', costPoints: 5000, timeDays: 14, icon: 'Sparkles' },
  { id: 'analytics', name: 'Custom Analytics Dashboard', description: 'Event tracking, user heatmaps, and exportable CSV reports.', costPoints: 2000, timeDays: 5, icon: 'BarChart3' }
];
