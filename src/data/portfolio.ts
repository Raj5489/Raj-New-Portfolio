/**
 * portfolio.ts — single source of truth for all content on the site.
 *
 * Every component reads from this file; nothing is hard-coded in JSX.
 * The "Ask Raj" assistant (faq.ts) is generated from the data below.
 */

export interface Identity {
  name: string
  fullName: string
  role: string
  tagline: string
  location: string
  email: string
  phone: string
  linkedin: string
  github: string
  languages: string[]
  interests: string[]
  resumePath: string
}

export const identity: Identity = {
  name: 'Raj Vankar',
  fullName: 'Raj Dhirubhai Vankar',
  role: 'QA Engineer / Software Tester',
  tagline: 'Detail-oriented tester turning bugs into green ticks.',
  location: 'Vadodara, Gujarat, India',
  email: 'rajvankar5489@gmail.com',
  phone: '+91-8690862521',
  linkedin: 'https://www.linkedin.com/in/rajvankar',
  github: 'https://github.com/rajvankar',
  languages: ['English', 'Hindi', 'Gujarati'],
  interests: [
    'Open Source Contributions',
    'UI/UX Design',
    'Tech Blogs and Books',
    'Photography',
    'Traveling',
  ],
  resumePath: '/resume/Raj_Vankar_Resume.pdf',
}

export const summary =
  'Computer Engineering graduate (2026) working as a QA Intern at FlexiFunnels, a SaaS platform for funnels, checkout, courses and affiliates, testing 26 modules. Earlier QA internship at Jashma Info Soft on web and mobile apps. Solid understanding of SDLC and STLC, with hands-on functional, regression, smoke, integration and UAT testing, API testing in Postman, and defect tracking and daily reporting in Google Sheets. Uses ChatGPT to draft test cases and documentation faster. Working knowledge of HTML, CSS, JavaScript, PHP and Python helps write bug reports developers can act on. Detail-oriented and keen to learn new testing tools and methods.'

export interface SkillGroup {
  category: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Testing Types',
    items: [
      'Manual',
      'Functional',
      'Regression',
      'Smoke',
      'Sanity',
      'Integration',
      'UAT',
      'Cross-browser',
    ],
  },
  {
    category: 'QA Concepts',
    items: [
      'SDLC',
      'STLC',
      'Test Case Design & Execution',
      'Defect Lifecycle',
      'Test Documentation & Reporting',
    ],
  },
  {
    category: 'Tools',
    items: ['Google Sheets', 'Postman (API testing)', 'Git', 'GitHub'],
  },
  {
    category: 'SaaS Areas Tested',
    items: [
      'Checkout and Payments',
      'Subscriptions',
      'Coupons',
      'Multi-currency',
      'User Roles and Access',
      'Integrations',
    ],
  },
  {
    category: 'AI-assisted Testing',
    items: ['ChatGPT for test case drafts and documentation'],
  },
  {
    category: 'Development Knowledge',
    items: ['SQL', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'PHP', 'Python'],
  },
]

export interface ExperienceItem {
  company: string
  role: string
  period: string
  mode: string
  description: string
  highlights: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: 'FlexiFunnels',
    role: 'QA Intern (Remote)',
    period: 'Aug 2026 — Present',
    mode: 'Remote',
    description:
      'Testing 26 modules before each release — functional, regression, smoke and integration.',
    highlights: [
      'Selling & payments: Products & Funnels, Digital Products, Bump Offer, Coupon Code, Subscription, Free Trial, Multicurrency, AppSumo',
      'Access & accounts: Membership, Sub User, Slug, White-label',
      'Page tools & growth: Editor, Parse Code, Split Test, Flexi Cookie Consent, FlexiViral, Flexiproof, Affiliate',
      'AI & data: AI Builder, AI Marketing Engine, Website Cloner, Flexi Genie, MCP, Reporting Dashboard, Standard Integration',
      'Logs bugs in Google Sheets with clear repro steps, retests fixes with developers, updates daily test reports',
    ],
  },
  {
    company: 'Jashma Info Soft Pvt Ltd',
    role: 'QA Tester (Intern)',
    period: 'Jan 2026 — Apr 2026',
    mode: 'On-site · Vadodara',
    description:
      'Wrote and ran 100+ manual test cases for web and mobile apps; logged 30+ defects.',
    highlights: [
      'Wrote and ran 100+ manual test cases for web and mobile apps across 5+ Android/iOS device & OS combinations',
      'Logged 30+ defects; performed functional, regression, smoke and UAT testing before each release',
      'Retested fixes with developers before sign-off; API testing in Postman',
      'Maintained test plans, execution reports and sign-off documents across sprints (STLC)',
      'Used ChatGPT to draft test cases and documentation',
    ],
  },
  {
    company: 'Maximux Completion System',
    role: 'Web Designer (Intern)',
    period: 'Jun 2021 — Jul 2021',
    mode: 'On-site · Vadodara',
    description:
      'Built and maintained live client web pages; delivered responsive, client-ready pages on schedule.',
    highlights: [
      'Built and maintained live client web pages',
      'Delivered responsive, client-ready pages on schedule',
    ],
  },
]

export interface Project {
  slug: string
  title: string
  dates: string
  tech: string[]
  bullets: string[]
  qaAngle: string
  github: string
  live: string
  screenshot: string | null
}

export const projects: Project[] = [
  {
    slug: 'share-me',
    title: 'Share Me: Real-Time P2P File Transfer App',
    dates: 'Sep — Oct 2025',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'WebRTC', 'Socket.io', 'Git'],
    bullets: [
      'Peer-to-peer file transfer with real-time progress updates',
      'Cross-browser verification on Chrome, Firefox and Edge',
      'Fixed UI inconsistencies found during browser matrix testing',
    ],
    qaAngle:
      'Verified real-time transfer integrity and connection reliability; ran cross-browser tests and logged UI defects with repro steps.',
    github: 'https://github.com/rajvankar/share-me',
    live: 'https://github.com/rajvankar/share-me',
    screenshot: null,
  },
  {
    slug: 'emotion-music',
    title: 'Emotion-Based Music Recommendation System',
    dates: 'Jun — Sep 2025',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Flask', 'OpenCV', 'Spotify API', 'YouTube API'],
    bullets: [
      'Detects emotion from webcam or image and recommends matching music',
      'Functional test cases for Spotify/YouTube API integrations',
      'Graceful handling of API failures tested end-to-end',
    ],
    qaAngle:
      'Checked emotion-detection accuracy under different lighting conditions; wrote functional test cases including graceful API-failure handling.',
    github: 'https://github.com/rajvankar/emotion-music',
    live: 'https://github.com/rajvankar/emotion-music',
    screenshot: null,
  },
  {
    slug: 'resort-management',
    title: 'Resort Management System (RMS)',
    dates: 'Jan — Apr 2024',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    bullets: [
      'Full-stack hospitality platform for bookings and availability',
      'Test cases for reservations, availability and billing accuracy',
      'Validated MySQL data integrity and fixed 3 consistency issues',
    ],
    qaAngle:
      'Designed test cases for reservations, availability and billing; validated MySQL data integrity and resolved 3 consistency issues.',
    github: 'https://github.com/rajvankar/resort-management-system',
    live: 'https://github.com/rajvankar/resort-management-system',
    screenshot: null,
  },
]

export interface EducationItem {
  degree: string
  school: string
  period: string
  detail: string
}

export const education: EducationItem[] = [
  {
    degree: 'B.Tech (Lateral) Computer Engineering',
    school: 'Parul University, Vadodara',
    period: '2023 — 2026',
    detail: 'CGPA 7.93/10',
  },
  {
    degree: 'Diploma in Computer Engineering',
    school: 'S.B Polytechnic, Savli, Vadodara (GTU)',
    period: 'Completed 2023',
    detail: '',
  },
]

export interface Certification {
  title: string
  detail: string
}

export const certifications: Certification[] = [
  { title: 'Python Programming Certification', detail: '85/100' },
  {
    title: 'IoT: Sensors, Microcontrollers and Fundamentals',
    detail: '72/100',
  },
  {
    title: 'Campus Management System — Project Fair Participant',
    detail: 'S.B Polytechnic, Savli — Certificate of Recognition',
  },
]

export const achievements: string[] = [
  '3-month QA internship at Jashma Info Soft running full STLC cycles; now testing 26 modules at FlexiFunnels',
  'Independently designed, built and QA-tested 3 full-stack projects',
  'Active GitHub contributor exploring new QA tools and AI-assisted testing',
]

export interface Stat {
  value: number
  suffix: string
  label: string
}

export const stats: Stat[] = [
  { value: 26, suffix: '+', label: 'Modules tested' },
  { value: 100, suffix: '+', label: 'Test cases written' },
  { value: 30, suffix: '+', label: 'Defects logged' },
  { value: 3, suffix: '', label: 'Full-stack projects' },
  { value: 5, suffix: '+', label: 'Device/OS combos' },
]

export const contactTopics = [
  'Job opportunity',
  'Freelance QA',
  'Question',
  'Other',
] as const

export type ContactTopic = (typeof contactTopics)[number]


