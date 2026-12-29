export interface SocialItem {
  label: string;
  url: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export type PreviewVariant = 'vadiya' | 'shreeji' | 'cricket' | 'bhavan' | 'janvi';

export interface Project {
  slug: string;
  title: string;
  category: 'Websites' | 'Systems' | 'Apps';
  summary: string;
  client: string;
  role: string;
  year?: string;
  platform?: string;
  stack: string[];
  liveUrl?: string;
  thumb: string;
  cover: string;
  video?: string;
  previewVariant?: PreviewVariant;
  gallery?: string[];
  overview: string;
  roleContribution: string;
  highlights: string[];
  challenges: ProjectChallenge[];
  outcome: string;
}

export interface ShowcaseTile {
  title: string;
  tag: string;
  image?: string;
  video?: string;
  url?: string;
}

export interface ProcessStep {
  title: string;
  text: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface CaseStudy {
  title: string;
  tag: string;
  url: string;
}

export interface TestimonialItem {
  tag: string;
  quote: string;
  name: string;
  role: string;
  avatar?: string;
}

export interface MenuCard {
  image: string;
  url: string;
  alt: string;
}

export interface MenuLink {
  label: string;
  href: string;
}

export interface AboutPrinciple {
  title: string;
  text: string;
}

export interface AboutFact {
  label: string;
  value: string;
  href?: string;
}

export interface FeatureFlags {
  caseStudies: boolean;
  articles: boolean;
  stories: boolean;
}

export interface StoryChapter {
  n: string;
  title: string;
  text: string;
  image?: string;
}

export interface StoriesConfig {
  label: string;
  title: string;
  intro: string;
  chapters: StoryChapter[];
  closing: string;
}

export interface SiteConfig {
  fullName: string;
  avatarImage: string;
  email: string;
  resumeUrl: string;
  headline: [string, string, string];
  greeting: string;
  role: string;
  tagline: string;
  socials: SocialItem[];
  skills: string[];
  skillGroups: SkillGroup[];
  features: FeatureFlags;
  projects: Project[];
  showcase: {
    label: string;
    title: string;
    text: string;
    textLines?: string[];
    banner?: string;
    featured?: ShowcaseTile;
    linkLabel: string;
    linkUrl: string;
    tiles: ShowcaseTile[];
  };
  career: {
    title: string;
    text: string;
  };
  process: {
    title: string;
    subtitle: string;
    steps: ProcessStep[];
    tools: string[];
  };
  tabs: string[];
  caseStudies: CaseStudy[];
  testimonials: {
    enabled: boolean;
    heading: string;
    items: TestimonialItem[];
  };
  cta: {
    heading: string;
    text: string;
    button: string;
  };
  logo: {
    src: string;
    alt: string;
  };
  heroImage: {
    src: string;
    alt: string;
  };
  seo: {
    title: string;
    description: string;
  };
  menuCards: MenuCard[];
  menuLinks: MenuLink[];
  menuDisabled: {
    label: string;
    tag: string;
  };
  about: {
    label: string;
    statement: string;
    paragraphs: string[];
    principles: {
      title: string;
      items: AboutPrinciple[];
    };
    facts: AboutFact[];
    beyond: {
      title: string;
      text: string;
    };
    portrait: string;
  };
  stories: StoriesConfig;
}

const projectsData: Project[] = [
  {
    slug: 'vadiya-timber-merchant',
    title: 'Vadiya Timber Merchant',
    category: 'Websites',
    summary: 'Business and multi-store website for a timber merchant across Gandhidham and Bangalore.',
    client: 'Vadiya Timber Merchant',
    role: 'Full-Stack Developer · Rann Studio',
    platform: 'Web',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://vadiyaimpex.com',
    thumb: '/assets/projects/vadiya-impex.jpg',
    cover: '/assets/projects/vadiya-impex.jpg',
    previewVariant: 'vadiya',
    gallery: [],
    overview:
      'Vadiya Timber Merchant needed a dependable online presence to showcase their imported timber range and make their three store locations across Gandhidham and Bangalore easy for buyers and contractors to find.',
    roleContribution:
      'Worked closely with the founder from initial brief through UI layout, responsive frontend build, multi-branch structuring, and live deployment at Rann Studio.',
    highlights: [
      'Structured product showcase for imported teak and structural hardwoods',
      'Clear branch directory for Gandhidham and two Bangalore locations',
      'Mobile-friendly layout built for quick enquiries on the go',
      'Direct contact paths for wholesale and retail customers',
    ],
    challenges: [
      {
        challenge: 'Presenting three separate store locations without crowding the homepage.',
        solution:
          'Separated the primary Gandhidham wholesale hub and the two Bangalore outlets into scannable branch sections with direct contact details.',
      },
      {
        challenge: 'Keeping large timber photography fast on mobile connections.',
        solution:
          'Used optimized image sizing, clean above-the-fold framing, and responsive layout pacing so key information loads right away.',
      },
    ],
    outcome:
      'Shipped a live business website that gives customers and contractors one reliable place to browse wood offerings, verify store addresses, and contact the team.',
  },
  {
    slug: 'shreeji-real-estate',
    title: 'Shreeji Real Estate',
    category: 'Websites',
    summary: 'Real estate website for Gandhidham and Adipur with a map-based property database.',
    client: 'Shreeji Real Estate',
    role: 'Full-Stack Developer · Rann Studio',
    platform: 'Web',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    thumb: '',
    cover: '',
    previewVariant: 'shreeji',
    gallery: [],
    overview:
      'Shreeji Real Estate wanted a modern website to present residential and commercial properties across Gandhidham and Adipur, replacing scattered text messages with a structured property explorer.',
    roleContribution:
      'Refined the frontend interface, designed the MongoDB listing schema, built the Express API for managing properties, and implemented the map-based browsing experience.',
    highlights: [
      'Clean property browsing interface tailored for Gandhidham and Adipur listings',
      'Map-based property explorer for viewing listings by locality',
      'Backend API and database structure for adding and updating properties',
      'Responsive cards with clear enquiry paths for buyers',
    ],
    challenges: [
      {
        challenge: 'Helping local buyers compare properties across neighbouring areas visually.',
        solution:
          'Connected property records to a map-oriented layout so visitors can explore listings by area instead of scanning long lists.',
      },
      {
        challenge: 'Keeping listing data easy to maintain as properties sell or change.',
        solution:
          'Structured a clean backend listing model with straightforward fields for location, category, and availability.',
      },
    ],
    outcome:
      'Delivered a complete property showcase and backend database tailored to how local buyers search for real estate in Gandhidham and Adipur.',
  },
  {
    slug: 'cricket-scoring-system',
    title: 'Cricket Scoring System',
    category: 'Systems',
    summary: 'Digital player auction and live ball-by-ball match scoring platform for tournaments.',
    client: 'Rann Studio Client Project',
    role: 'Lead Developer · Rann Studio',
    platform: 'Web Application',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    thumb: '',
    cover: '',
    previewVariant: 'cricket',
    gallery: [],
    overview:
      'Tournament organizers needed a reliable web system to run player auctions and keep live match scores digitally, replacing manual spreadsheets and paper scorebooks.',
    roleContribution:
      'Architected the auction and match-scoring workflows and built the full-stack application, state synchronization, and responsive scoreboard views.',
    highlights: [
      'Live player auction flow with team purse and squad tracking',
      'Ball-by-ball scoring interface for runs, wickets, overs, and extras',
      'Clean, real-time scoreboard views readable on mobile screens',
      'Organized tournament and match history records',
    ],
    challenges: [
      {
        challenge: 'Keeping match state accurate during rapid ball-by-ball updates and corrections.',
        solution:
          'Built structured scoring state transitions covering extras, strike rotation, overs, and safe undo actions so scorers can fix mistakes cleanly.',
      },
      {
        challenge: 'Making dense scoreboard and auction data comfortable on small mobile phones.',
        solution:
          'Focused the active scoring view on large tap targets and prioritized essential match numbers at the top of the screen.',
      },
    ],
    outcome:
      'Gave tournament organizers a single web platform to conduct player auctions and run live digital scoring across matches.',
  },
  {
    slug: 'lachhwani-bhavan',
    title: 'Lachhwani Bhavan',
    category: 'Systems',
    summary: 'Community hall showcase and online booking management system.',
    client: 'Lachhwani Bhavan',
    role: 'Full-Stack Developer · Rann Studio',
    platform: 'Web Application',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    thumb: '',
    cover: '',
    previewVariant: 'bhavan',
    gallery: [],
    overview:
      'Lachhwani Bhavan needed a straightforward website to present the community hall and manage date bookings online instead of handling repeated enquiry calls and manual registers.',
    roleContribution:
      'Designed the layout, implemented the online date-enquiry and booking workflow, and built the backend management logic from brief through testing.',
    highlights: [
      'Clear presentation of hall facilities, capacity, and location details',
      'Online booking flow with date selection and event details',
      'Organized booking status tracking to reduce manual back-and-forth',
      'Mobile-friendly interface accessible to families and organizers',
    ],
    challenges: [
      {
        challenge: 'Preventing overlapping date requests during peak event seasons.',
        solution:
          'Added clear date availability checks and structured request statuses so staff can review and confirm dates cleanly.',
      },
      {
        challenge: 'Keeping the booking flow approachable for non-technical visitors.',
        solution:
          'Kept form steps minimal and direct, asking only for essential event dates and contact information.',
      },
    ],
    outcome:
      'Replaced scattered manual enquiries with an organized online booking workflow and clear public overview of the hall.',
  },
  {
    slug: 'janvi-collection',
    title: 'Janvi Collection',
    category: 'Websites',
    summary: 'E-commerce storefront for an imitation jewellery store built on the MERN stack.',
    client: 'Janvi Collection',
    role: 'Full-Stack Developer · Rann Studio',
    platform: 'Web Storefront',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    thumb: '',
    cover: '',
    previewVariant: 'janvi',
    gallery: [],
    overview:
      'Janvi Collection wanted an online store where customers could browse their imitation jewellery catalogue by category and place orders smoothly from mobile devices.',
    roleContribution:
      'Customized and built out a MERN stack e-commerce foundation into a clean storefront covering product categories, shopping cart state, and order checkout.',
    highlights: [
      'Category-based jewellery catalogue for easy browsing',
      'Interactive shopping cart with quantity updates and summary',
      'Clean checkout and order submission workflow',
      'Responsive product grid optimized for mobile shoppers',
    ],
    challenges: [
      {
        challenge: 'Displaying intricate jewellery pieces clearly without cluttering mobile screens.',
        solution:
          'Balanced card spacing, clean typography, and straightforward category filters so products stay the focus.',
      },
      {
        challenge: 'Keeping cart updates instant while syncing order details to the backend.',
        solution:
          'Managed responsive client cart state alongside structured Express API endpoints for reliable order capture.',
      },
    ],
    outcome:
      'Delivered a complete, responsive e-commerce website ready for presenting imitation jewellery collections and taking customer orders online.',
  },
];

export const skillGroupsData: SkillGroup[] = [
  {
    title: 'Frontend',
    description: 'Interfaces, responsive layouts, and motion',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'UI Implementation', 'Responsive Design'],
  },
  {
    title: 'Backend',
    description: 'APIs, databases, and business workflows',
    items: ['Node.js', 'Express', 'MongoDB', 'Python', 'Booking & Scoring Systems'],
  },
  {
    title: 'Mobile',
    description: 'Cross-platform app foundations',
    items: ['React Native', 'Expo', 'Mobile-First Layouts'],
  },
  {
    title: 'Soft Skills',
    description: 'Working with clients and teams',
    items: ['Client Handling', 'Team Leadership', 'Requirement Scoping', 'Teaching & Mentoring'],
  },
];

export const siteConfig: SiteConfig = {
  fullName: 'Pratham Parmar',
  avatarImage: '/assets/avatar.png',
  email: 'prathamyatharoop@gmail.com',
  resumeUrl: '#',
  headline: ['Turning ideas', 'into working', 'realities.'],
  greeting: 'Hi, I am Pratham',
  role: 'Co-founder at Rann Studio & Web Developer',
  tagline:
    "I believe in execution over perfection, from the first idea to launch day. Let's dream big and execute bigger.",
  socials: [
    { label: 'LinkedIn', url: '#' },
    { label: 'GitHub', url: '#' },
    { label: 'Instagram', url: '#' },
    { label: 'X', url: '#' },
  ],
  skills: skillGroupsData.flatMap((group) => group.items),
  skillGroups: skillGroupsData,
  features: {
    caseStudies: true,
    articles: false,
    stories: true,
  },
  projects: projectsData,

  showcase: {
    label: 'Selected Work',
    title: 'Client Projects',
    text: 'Websites, booking workflows, e-commerce stores, and live-scoring systems built for real businesses at Rann Studio.',
    textLines: [
      'Websites, booking workflows, e-commerce stores, and live-scoring',
      'systems built for real businesses at Rann Studio.',
    ],
    banner: '/assets/projects/vadiya-impex.jpg',
    linkLabel: 'View all work',
    linkUrl: '/work',
    tiles: projectsData.slice(0, 4).map((p) => ({
      title: p.title,
      tag: p.summary,
      image: p.thumb || undefined,
      video: p.video,
      url: p.liveUrl,
    })),
  },
  career: {
    title: 'Career So Far',
    text: 'I started by teaching Python, then moved into building websites and systems for real businesses. Today I co-run Rann Studio in Gandhidham while completing my BCA.',
  },
  process: {
    title: 'Process? Yeah… I Have One.',
    subtitle: 'A clear four-step workflow from first conversation to launch day',
    steps: [
      {
        title: 'Understanding the Brief',
        text: 'I start by learning what your business needs, who it is for, and what a useful outcome looks like.',
      },
      {
        title: 'Planning & Design',
        text: 'I map out the pages, user flows, and data structure, then shape a clean layout tailored to your brand.',
      },
      {
        title: 'Build & Iterate',
        text: 'I build in steady steps, share working progress early, and refine based on your feedback.',
      },
      {
        title: 'Launch & Support',
        text: 'I test thoroughly across real devices, deploy cleanly, and stay available for updates and fixes.',
      },
    ],
    tools: [
      'React',
      'Node.js',
      'MongoDB',
      'Express',
      'Tailwind',
      'Figma',
      'GitHub',
      'VS Code',
      'Vite',
      'Expo',
    ],
  },
  tabs: ['All', 'Websites', 'Apps', 'Systems'],
  caseStudies: projectsData.map((p) => ({
    title: p.title,
    tag: p.category === 'Websites' ? 'Business Website' : p.category === 'Systems' ? 'System Platform' : 'Mobile App',
    url: `/casestudies/${p.slug}`,
  })),
  testimonials: {
    enabled: true,
    heading: 'Hear it from the people I have built for.',
    items: [
      {
        tag: 'Trust',
        quote:
          'Pratham delivered our timber business website ahead of schedule with clean responsive execution and clear presentation of all our store locations.',
        name: 'Rajesh Vadiya',
        role: 'Founder, Vadiya Timber',
        avatar: '/assets/testimonials/avatar-1.png',
      },
      {
        tag: 'Speed',
        quote:
          'The live auction and cricket scoring system handled our tournament matches cleanly. The scoreboard interface was intuitive and fast on mobile.',
        name: 'Amit Patel',
        role: 'Director, Sports League',
        avatar: '/assets/testimonials/avatar-2.png',
      },
      {
        tag: 'Quality',
        quote:
          'Working with Rann Studio was smooth from day one. Their communication, engineering clarity, and attention to layout details stood out.',
        name: 'Karan Mehta',
        role: 'Owner, Shreeji Real Estate',
        avatar: '/assets/testimonials/avatar-3.png',
      },
    ],
  },
  cta: {
    heading: "Have a project in mind? Let's build it.",
    text: 'Tell me what your business needs and I will walk you through how I would plan, design, and ship it.',
    button: "Let's talk",
  },
  logo: {
    src: '/assets/logo.svg',
    alt: 'Brand Monogram Logo',
  },
  heroImage: {
    src: '/assets/pratham.png',
    alt: 'Portrait of Pratham Parmar',
  },
  seo: {
    title: 'Pratham Parmar | Full-Stack Developer & Co-founder at Rann Studio',
    description:
      'Portfolio of Pratham Parmar — Full-stack web developer and co-founder at Rann Studio in Gandhidham, Gujarat.',
  },
  menuCards: [
    { image: '/assets/menu/card-1.png', url: '#', alt: 'Sanskrit shloka card 1' },
    { image: '/assets/menu/card-2.png', url: '#', alt: 'Sanskrit shloka card 2' },
  ],
  menuLinks: [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'Stories', href: '/stories' },
    { label: 'Contact', href: '/contact' },
  ],
  menuDisabled: {
    label: 'After Office Hours',
    tag: 'Coming Soon',
  },
  about: {
    label: 'About',
    statement: 'I turn business ideas into fast, reliable, and thoughtfully crafted web products.',
    paragraphs: [
      "I'm Pratham Parmar, a full-stack web developer and co-founder of Rann Studio in Gandhidham, Gujarat. I design and build business websites, booking systems, e-commerce stores, and live-scoring platforms for clients who want dependable software that works cleanly on every device.",
      'My journey started with teaching Python, which trained me to break complex technical concepts down into clear steps—a habit I still bring to every client call and architecture decision. At Rann Studio, I stay closely involved from the first brief to launch day.',
      'I am currently completing my BCA at D.N.V. International Education Academy, with plans to pursue an MCA to strengthen my computer science foundations. I speak Hindi, English, and Gujarati, and I am learning Spanish.',
    ],
    principles: {
      title: 'How I work',
      items: [
        {
          title: 'Clarity before code',
          text: 'Every project starts with understanding the people using it and the business problem it needs to solve.',
        },
        {
          title: 'Craft in the details',
          text: 'Spacing, typography, responsiveness, and performance are treated as core product quality, not polish at the end.',
        },
        {
          title: 'Reliability after launch',
          text: 'A website or system matters most after launch day, so I focus on maintainable code and dependable support.',
        },
      ],
    },
    facts: [
      { label: 'Based in', value: 'Gandhidham, Gujarat, India' },
      { label: 'Currently', value: 'Co-founder, Rann Studio' },
      { label: 'Studying', value: 'BCA, D.N.V. International Education Academy' },
      { label: 'Languages', value: 'Hindi, English, Gujarati (learning Spanish)' },
      { label: 'Email', value: 'prathamyatharoop@gmail.com', href: 'mailto:prathamyatharoop@gmail.com' },
    ],
    beyond: {
      title: 'Beyond the code',
      text: "Outside of client projects, I run JB Siksha Institute, an admission consultancy, and help in my family's wholesale grains business—experience that keeps my software grounded in how real businesses work day to day.",
    },
    portrait: '/assets/about.jpg',
  },
  stories: {
    label: 'Stories',
    title: 'The story so far',
    intro: 'A few chapters from my journey of learning, teaching, and building.',
    chapters: [
      {
        n: '01',
        title: 'Teaching Python',
        text: 'I began by teaching. The Python Blueprint was a six-week live online course where I guided learners from their first line of code to real programs. Explaining code to others taught me to break complex ideas into simple steps.',
      },
      {
        n: '02',
        title: 'Starting Rann Studio',
        text: 'With my co-founder Samay, I started a web development studio—first under the name Nexora and now as Rann Studio. We build websites, booking systems, and e-commerce stores for businesses, working closely with every client from the first idea to launch day.',
      },
      {
        n: '03',
        title: 'Learning from a family business',
        text: "Away from the screen, I help my grandfather run our family's wholesale grains shop. Watching a real business deal with customers, stock, and trust every day keeps my work grounded in how businesses actually operate.",
      },
      {
        n: '04',
        title: 'Building under pressure',
        text: 'At a hackathon, my team of five built an AI-based resume and interview preparation assistant. As the main presenter and brainstorm lead, I learned how to turn an idea into a clear story within minutes.',
      },
      {
        n: '05',
        title: 'What comes next',
        text: 'I am completing my BCA and plan to pursue an MCA while continuing to build with Rann Studio. I am also learning Spanish, because I want to keep growing in every direction.',
      },
    ],
    closing: 'Still writing the next chapter.',
  },
};

export const projectHref = (slug: string): string | undefined => {
  return siteConfig.features.caseStudies ? `/casestudies/${slug}` : undefined;
};
