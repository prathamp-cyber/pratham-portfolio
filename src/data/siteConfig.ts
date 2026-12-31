export interface SocialItem {
  label: string;
  url: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface Project {
  slug: string;
  title: string;
  tag: string;
  summary: string;
  liveUrl: string;
  image: string;
  featured?: boolean;
  category?: string;
  client?: string;
  role?: string;
  platform?: string;
  stack?: string[];
  thumb?: string;
  cover?: string;
  overview?: string;
  roleContribution?: string;
  highlights?: string[];
  challenges?: ProjectChallenge[];
  outcome?: string;
}

export interface ShowcaseTile {
  title: string;
  tag: string;
  image?: string;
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

export interface AchievementStat {
  value: number;
  label: string;
}

export interface AchievementLink {
  label: string;
  url: string;
}

export interface AchievementBanner {
  title: string;
  subtitle: string;
  footnote: string;
  image?: string;
}

export interface AchievementPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  fit?: 'cover' | 'contain';
  position?: string;
}

export interface AchievementItem {
  slug: string;
  type: string;
  title: string;
  issuer?: string;
  place?: string;
  organization?: string;
  dateLabel: string;
  description: string;
  link?: AchievementLink;
  banner?: AchievementBanner;
  photos: AchievementPhoto[];
}

export interface AchievementsConfig {
  label: string;
  title: string;
  intro: string;
  stats: AchievementStat[];
  items: AchievementItem[];
}

export interface FeatureFlags {
  work: boolean;
  caseStudies: boolean;
  articles: boolean;
  stories: boolean;
}

export interface WorkStat {
  value: number;
  label: string;
}

export interface WorkProjectDetail {
  industry?: string;
  role?: string;
  inside?: string[];
}

export interface WorkConfig {
  label: string;
  title: string;
  intro: string;
  stats: WorkStat[];
  featuredLabel: string;
  industryLabel: string;
  roleLabel: string;
  insideLabel: string;
  ctaLabel: string;
  details: Record<string, WorkProjectDetail>;
  servicesTitle: string;
  services: string[];
  processTitle: string;
  moreSoon: string;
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

export interface StatementConfig {
  label: string;
  text: string;
  keywords: string[];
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
  projectsSection: {
    title: string;
    linkLabel: string;
    linkUrl: string;
  };
  work: WorkConfig;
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
  statement: StatementConfig;
  career: {
    title: string;
    text: string;
  };
  achievements: AchievementsConfig;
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
    slug: 'preeti-designer',
    title: 'Preeti Designer',
    tag: 'Boutique & Rental Website',
    summary:
      'A website for a Gandhidham groom wear and ethnic wear boutique where customers can explore sherwanis, suits and Indo-Western outfits to buy or rent.',
    liveUrl: 'https://www.preetidesigner.com',
    featured: true,
    image: '/assets/projects/preeti-designers.png',
  },
  {
    slug: 'vadiya-impex',
    title: 'Vadiya Impex',
    tag: 'Business Website',
    summary:
      'A business website for a timber merchant and importer serving Gandhidham, Kutch and Bangalore.',
    liveUrl: 'https://vadiyaimpex.com',
    image: '/assets/projects/vadiya-impex.png',
  },
  {
    slug: 'iskcon-gandhidham',
    title: 'ISKCON Gandhidham',
    tag: 'Temple Website',
    summary:
      'The official website of Sri Sri Radha Madanmohanji Mandir with darshan, aarti timings, festivals, seva and donations.',
    liveUrl: 'https://www.iskcongandhidham.com',
    image: '/assets/projects/iskcon-gandhidham.jpg',
  },
  {
    slug: 'the-ad-efffect',
    title: 'The AD Efffect',
    tag: 'Studio Website',
    summary: 'A minimal website for an architecture and interior design studio.',
    liveUrl: 'https://www.theadefffect.com',
    image: '/assets/projects/the-ad-efffect.png',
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

const CONTACT_EMAIL = 'prathamyatharoop@gmail.com';

export const siteConfig: SiteConfig = {
  fullName: 'Pratham Parmar',
  avatarImage: '/assets/avatar.png',
  email: CONTACT_EMAIL,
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
    { label: 'Email', url: `mailto:${CONTACT_EMAIL}` },
  ],
  skills: skillGroupsData.flatMap((group) => group.items),
  skillGroups: skillGroupsData,
  features: {
    work: true,
    caseStudies: false,
    articles: false,
    stories: true,
  },
  projects: projectsData,
  projectsSection: {
    title: 'Live Projects',
    linkLabel: 'View all work',
    linkUrl: '/work',
  },
  work: {
    label: 'Work',
    title: 'Selected work',
    intro:
      'A selection of websites designed and built at Rann Studio for businesses in fashion retail, the timber trade, a temple community and architecture.',
    stats: [
      { value: 4, label: 'Live websites' },
      { value: 4, label: 'Industries covered' },
    ],
    featuredLabel: 'Featured',
    industryLabel: 'Industry',
    roleLabel: 'Role',
    insideLabel: "What's inside",
    ctaLabel: 'Visit live site',
    details: {
      'preeti-designer': {
        industry: 'Fashion and ethnic wear',
        role: 'Design and development',
        inside: [
          'Groom wear, sherwani and ethnic wear collections',
          'Buy or rent options for customers',
          'A local Gandhidham boutique brought online',
        ],
      },
      'vadiya-impex': {
        industry: 'Timber import and export',
        role: 'Design and development',
        inside: [
          'Premium teak and hardwood range',
          'Kiln drying and custom timber solutions',
          'Serving Gandhidham, Kutch, Gujarat and Bangalore',
        ],
      },
      'iskcon-gandhidham': {
        industry: 'Temple and community',
        role: 'Design and development',
        inside: [
          'Darshan and aarti timings',
          'Festivals, kirtans and Bhagavad Gita content',
          'Seva and 80G donations',
        ],
      },
      'the-ad-efffect': {
        industry: 'Architecture and interior design',
        role: 'Design and development',
        inside: [
          'Minimalist residential and commercial work',
          "A luxury studio identity built around 'Form Follows Function'",
          'Architecture and interior design services',
        ],
      },
    },
    servicesTitle: 'What I can build for you',
    services: [
      'Website',
      'Web app',
      'E-commerce store',
      'Booking system',
      'Mobile app',
      'Something else',
    ],
    processTitle: 'How a project runs',
    moreSoon: 'More projects are on the way.',
  },
  showcase: {
    label: 'The Showcase',
    title: 'Client Work',
    text: 'A few of the websites we have built for real businesses at Rann Studio.',
    banner: projectsData[0].image,
    featured: {
      title: projectsData[0].title,
      tag: projectsData[0].tag,
      image: projectsData[0].image,
      url: projectsData[0].liveUrl,
    },
    linkLabel: 'View more',
    linkUrl: '/work',
    tiles: projectsData.slice(1).map((p) => ({
      title: p.title,
      tag: p.tag,
      image: p.image,
      url: p.liveUrl,
    })),
  },
  statement: {
    label: 'How I build',
    text: 'Yes, I use AI to code. But the difference is, I have the foundation and the logic and I take accountability for my code.',
    keywords: ['foundation', 'logic', 'accountability'],
  },
  career: {
    title: 'Career So Far',
    text: 'I started by teaching Python, then moved into building websites and systems for real businesses. Today I co-run Rann Studio in Gandhidham while completing my BCA.',
  },
  achievements: {
    label: 'Achievements',
    title: 'Recent milestones',
    intro: 'Certifications, wins and hands-on experience from the past few months.',
    stats: [
      { value: 1, label: 'Professional certificate' },
      { value: 1, label: 'Hackathon win' },
      { value: 2, label: 'Months of internship' },
    ],
    items: [
      {
        slug: 'google-ux-design',
        type: 'Certification',
        title: 'Google UX Design Professional Certificate',
        issuer: 'Google, via Coursera',
        dateLabel: '', // TODO: add the completion date (Month YYYY)
        description:
          "Completed Google's professional program in user experience design, covering user research, wireframing, prototyping and usability testing.",
        link: {
          label: 'View credential',
          url: 'https://www.coursera.org/account/accomplishments/professional-cert/8UL603Q3UXSD',
        },
        banner: {
          title: 'Google UX Design',
          subtitle: 'Professional Certificate',
          footnote: 'Issued via Coursera',
          image: '',
        },
        photos: [
          {
            src: '/assets/achievements/google-ux-design/photo-1.jpg',
            alt: 'Google UX Design Professional Certificate, certificate of completion',
            width: 1800,
            height: 1391,
            fit: 'contain',
          },
          {
            src: '/assets/achievements/google-ux-design/photo-2.png?v=2',
            alt: 'Google UX Design Professional Certificate badge',
            width: 1024,
            height: 1024,
            fit: 'contain',
          },
        ],
      },
      {
        slug: 'district-hackathon',
        type: 'Achievement',
        title: 'Hackathon Winner',
        place: 'GTU, held at Dunes College',
        dateLabel: '12 September 2026',
        description:
          'Won the District Level Hackathon organised by Dunes College Gandhidham & GTU.',
        photos: [
          {
            src: '/assets/achievements/district-hackathon/photo-1.png?v=4',
            alt: 'Group photo at the District Level Hackathon',
            width: 2620,
            height: 1472,
            fit: 'cover',
          },
          {
            src: '/assets/achievements/district-hackathon/photo-2.jpg?v=2',
            alt: 'Portrait photo at the District Level Hackathon',
            width: 1012,
            height: 1800,
            fit: 'cover',
            position: 'center 22%',
          },
          {
            src: '/assets/achievements/district-hackathon/photo-3.png?v=4',
            alt: 'Working on a laptop during the hackathon',
            width: 1728,
            height: 2304,
            fit: 'cover',
            position: 'center 30%',
          },
        ],
      },
      {
        slug: 'automation-internship',
        type: 'Experience',
        title: 'Agentic Automation Engineering Internship',
        organization: '',
        dateLabel: '1 Oct 2026 to 30 Nov 2026',
        description:
          'Completed a two-month internship in the role of Agentic Automation Engineer, gaining hands-on experience in a professional environment.',
        photos: [
          {
            src: '/assets/achievements/automation-internship/photo-1.jpg',
            alt: 'During the agentic automation engineering internship, photo 1',
            width: 1350,
            height: 1800,
            fit: 'cover',
            position: 'center 20%',
          },
          {
            src: '/assets/achievements/automation-internship/photo-2.jpg',
            alt: 'During the agentic automation engineering internship, photo 2',
            width: 1350,
            height: 1800,
            fit: 'cover',
            position: 'center 20%',
          },
        ],
      },
    ],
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
  tabs: ['All', ...projectsData.map((p) => p.tag)],
  caseStudies: projectsData.map((p) => ({
    title: p.title,
    tag: p.tag,
    url: p.liveUrl,
  })),
  testimonials: {
    enabled: true,
    heading: 'Hear it from the people I have built for.',
    items: [
      {
        tag: 'Trust',
        quote:
          'Pratham delivered our business website ahead of schedule with clean responsive execution and clear presentation of all our store locations.',
        name: 'Rajesh Vadiya',
        role: 'Founder, Vadiya Impex',
        avatar: '/assets/testimonials/avatar-1.png',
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
      { label: 'Email', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    ],
    beyond: {
      title: 'Beyond the code',
      text: "Outside of client work, I run JB Siksha Institute, an admission consultancy, and help in my family's wholesale grains business—experience that keeps my software grounded in how real businesses work day to day.",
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
