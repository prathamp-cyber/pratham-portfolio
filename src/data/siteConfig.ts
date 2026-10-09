export interface SocialItem {
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  title: string;
  category: 'Websites' | 'Systems' | 'Apps';
  summary: string;
  client: string;
  role: string;
  year?: string;
  platform?: string;
  stack?: string[];
  liveUrl?: string;
  thumb: string;
  cover: string;
  gallery?: string[];
  overview: string;
  highlights: string[];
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
  features: FeatureFlags;
  projects: Project[];
  showcase: {
    label: string;
    title: string;
    text: string;
    textLines?: string[];
    banner?: string;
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
    slug: "vadiya-timber-merchant",
    title: "Vadiya Timber Merchant",
    category: "Websites",
    summary: "A clean portfolio and business website for a timber merchant with three stores across Gandhidham and Bangalore.",
    client: "Vadiya Timber Merchant",
    role: "Design & Development",
    overview: "Vadiya Timber Merchant needed a professional online presence that presents its timber range clearly and makes its three store locations easy to find. We built a fast, responsive business website that helps customers understand the business and get in touch.",
    highlights: [
      "Portfolio-style presentation of the business",
      "Details for all three store locations (Gandhidham and two in Bangalore)",
      "Responsive layout for mobile customers",
      "Clear contact and enquiry paths"
    ],
    thumb: "/assets/projects/vadiya-timber-merchant/thumb.jpg",
    cover: "/assets/projects/vadiya-timber-merchant/cover.jpg",
    gallery: [
      "/assets/projects/vadiya-timber-merchant/gallery-1.jpg",
      "/assets/projects/vadiya-timber-merchant/gallery-2.jpg",
      "/assets/projects/vadiya-timber-merchant/gallery-3.jpg"
    ]
  },
  {
    slug: "shreeji-real-estate",
    title: "Shreeji Real Estate",
    category: "Websites",
    summary: "A real estate website for a Gandhidham and Adipur property business, with a refined interface and a map-based property database.",
    client: "Shreeji Real Estate",
    role: "Design & Development",
    overview: "Shreeji Real Estate wanted a modern website for presenting properties in Gandhidham and Adipur. We refined the interface first, then built a backend and a map-based property database so listings can be managed and explored visually.",
    highlights: [
      "Refined, modern interface for browsing properties",
      "Map-based property database",
      "Backend for managing listings"
    ],
    thumb: "/assets/projects/shreeji-real-estate/thumb.jpg",
    cover: "/assets/projects/shreeji-real-estate/cover.jpg",
    gallery: [
      "/assets/projects/shreeji-real-estate/gallery-1.jpg",
      "/assets/projects/shreeji-real-estate/gallery-2.jpg",
      "/assets/projects/shreeji-real-estate/gallery-3.jpg"
    ]
  },
  {
    slug: "cricket-scoring-system",
    title: "Cricket Scoring System",
    category: "Systems",
    summary: "A cricket auction and live scoring platform for running tournaments digitally.",
    client: "Rann Studio client project",
    role: "Design & Development",
    overview: "A web platform that brings player auctions and live match scoring together in one place, built for tournament organisers who want a fast, clear and reliable way to run and follow matches.",
    highlights: [
      "Player auction flow",
      "Live match scoring",
      "Clear, responsive scoreboard views"
    ],
    thumb: "/assets/projects/cricket-scoring-system/thumb.jpg",
    cover: "/assets/projects/cricket-scoring-system/cover.jpg",
    gallery: [
      "/assets/projects/cricket-scoring-system/gallery-1.jpg",
      "/assets/projects/cricket-scoring-system/gallery-2.jpg",
      "/assets/projects/cricket-scoring-system/gallery-3.jpg"
    ]
  },
  {
    slug: "lachhwani-bhavan",
    title: "Lachhwani Bhavan",
    category: "Systems",
    summary: "An online booking system for a community hall.",
    client: "Lachhwani Bhavan",
    role: "Design & Development",
    overview: "Lachhwani Bhavan needed a simple way to present the hall and manage bookings online. We built a website with a booking system that replaces back-and-forth enquiries with a clear, organised flow.",
    highlights: [
      "Online hall booking flow",
      "Organised management of bookings",
      "Simple, mobile-friendly interface"
    ],
    thumb: "/assets/projects/lachhwani-bhavan/thumb.jpg",
    cover: "/assets/projects/lachhwani-bhavan/cover.jpg",
    gallery: [
      "/assets/projects/lachhwani-bhavan/gallery-1.jpg",
      "/assets/projects/lachhwani-bhavan/gallery-2.jpg",
      "/assets/projects/lachhwani-bhavan/gallery-3.jpg"
    ]
  },
  {
    slug: "janvi-collection",
    title: "Janvi Collection",
    category: "Websites",
    summary: "An e-commerce website for an imitation jewellery store.",
    client: "Janvi Collection",
    role: "Design & Development",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    overview: "Janvi Collection needed an online store to showcase and sell imitation jewellery. We customised a MERN e-commerce foundation into a clean, brand-friendly shopping experience.",
    highlights: [
      "Product catalogue with categories",
      "Cart and checkout flow",
      "Responsive storefront"
    ],
    thumb: "/assets/projects/janvi-collection/thumb.jpg",
    cover: "/assets/projects/janvi-collection/cover.jpg",
    gallery: [
      "/assets/projects/janvi-collection/gallery-1.jpg",
      "/assets/projects/janvi-collection/gallery-2.jpg",
      "/assets/projects/janvi-collection/gallery-3.jpg"
    ]
  }
];

export const siteConfig: SiteConfig = {
  fullName: "Pratham Parmar",
  avatarImage: "/assets/avatar.png",
  email: "prathamyatharoop@gmail.com",
  resumeUrl: "#",
  headline: ["Turning ideas", "into working", "realities."],
  greeting: "Hi, I am Pratham",
  role: "Co-founder at Rann Studio & Web Developer",
  tagline: "I believe in execution over perfection, from the first idea to launch day.Let's dream big and execute bigger.",
  socials: [
    { label: "LinkedIn", url: "#" },
    { label: "GitHub", url: "#" },
    { label: "Instagram", url: "#" },
    { label: "X", url: "#" },
  ],
  skills: [
    "Full-Stack Development",
    "React",
    "Node.js & Express",
    "MongoDB",
    "React Native",
    "Python",
    "UI Implementation",
    "E-commerce",
    "Booking Systems",
    "Live Scoring Systems",
    "Client Handling",
    "Team Leadership",
  ],
  features: {
    caseStudies: false,
    articles: false,
    stories: true,
  },
  projects: projectsData,

  showcase: {
    label: "The Showcase",
    title: "Client Work",
    text: "A few of the websites and systems we have built for clients at Rann Studio.",
    textLines: [
      "A few of the websites and systems we have built for clients",
      "at Rann Studio, turning ambitious ideas into sleek,",
      "performant digital realities."
    ],
    banner: "/assets/showcase/banner.png",
    linkLabel: "View all work",
    linkUrl: "/casestudies",
    tiles: projectsData.slice(0, 4).map((p) => ({
      title: p.title,
      tag: p.summary.split('.')[0],
      image: p.thumb,
      url: `/casestudies/${p.slug}`,
    })),
  },
  career: {
    title: "Career So Far",
    text: "I started by teaching Python, then moved into building websites and apps for real businesses. Today I co-run Rann Studio with my co-founder while finishing my BCA.",
  },
  process: {
    title: "Process? Yeah… I Have One.",
    subtitle: "And creative toolkit",
    steps: [
      {
        title: "Understanding the Brief",
        text: "I start by learning what your business needs, who it is for, and what success looks like.",
      },
      {
        title: "Planning & Design",
        text: "I plan the pages and features, then shape a clean layout that fits your brand.",
      },
      {
        title: "Build & Iterate",
        text: "I build in small steps, share progress often, and refine based on your feedback.",
      },
      {
        title: "Launch & Support",
        text: "I launch, test on real devices, and stay available for fixes and updates.",
      },
    ],
    tools: [
      "React",
      "Node.js",
      "MongoDB",
      "Express",
      "Tailwind",
      "Figma",
      "GitHub",
      "VS Code",
      "Vite",
      "Expo",
      "Antigravity",
    ],
  },
  tabs: ["Websites", "Apps", "Systems"],
  caseStudies: projectsData.map((p) => ({
    title: p.title,
    tag: p.category === 'Websites' ? 'Business Website' : (p.category === 'Systems' ? 'System Platform' : 'Mobile App'),
    url: `/casestudies/${p.slug}`,
  })),
  testimonials: {
    enabled: true,
    heading: "Hear it from the people I have built for.",
    items: [
      {
        tag: "Trust",
        quote: "Pratham delivered our real estate platform ahead of schedule with flawless responsive execution and superb design direction.",
        name: "Rajesh Vadiya",
        role: "Founder, Vadiya Timber",
        avatar: "/assets/testimonials/avatar-1.png",
      },
      {
        tag: "Speed",
        quote: "The live auction and cricket scoring engine handled peak traffic effortlessly. The UI was intuitive and ultra fast.",
        name: "Amit Patel",
        role: "Director, Sports League",
        avatar: "/assets/testimonials/avatar-2.png",
      },
      {
        tag: "Quality",
        quote: "Working with Rann Studio was smooth from day one. Their engineering clarity and design quality are unmatched.",
        name: "Karan Mehta",
        role: "Owner, Shreeji Real Estate",
        avatar: "/assets/testimonials/avatar-3.png",
      },
    ],
  },
  cta: {
    heading: "Have a project in mind? Let's talk.",
    text: "Tell me what you are building and I will tell you how I would approach it.",
    button: "Let's talk",
  },
  logo: {
    src: "/assets/logo.svg",
    alt: "Brand Monogram Logo",
  },
  heroImage: {
    src: "/assets/pratham.png",
    alt: "Portrait of Pratham",
  },
  seo: {
    title: "Pratham Parmar | Full-Stack Developer",
    description: "Personal portfolio of Pratham Parmar. Web Developer & Co-founder at Rann Studio.",
  },
  menuCards: [
    { image: "/assets/menu/card-1.png", url: "#", alt: "Featured project" },
    { image: "/assets/menu/card-2.png", url: "#", alt: "Featured work" },
  ],
  menuLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Case Studies", href: "/casestudies" },
    { label: "Stories", href: "/stories" },
    { label: "Articles", href: "/articles" },
  ],
  menuDisabled: {
    label: "After Office Hours",
    tag: "Coming Soon",
  },
  about: {
    label: "About",
    statement: "I turn business ideas into fast, reliable and thoughtfully crafted digital products.",
    paragraphs: [
      "I'm Pratham Parmar, a full-stack developer and co-founder of Rann Studio, based in Gandhidham, Gujarat. I design and build websites, booking systems, e-commerce stores and live-scoring platforms for businesses that want a dependable, polished presence online.",
      "My journey began with teaching Python, which taught me to explain complex ideas simply, a habit I carry into every project. At Rann Studio, I work closely with clients from the first conversation to launch day, translating their goals into clear structures, refined interfaces and robust, maintainable code.",
      "I am currently completing my BCA at D.N.V. International Education Academy, with plans to pursue an MCA to deepen my engineering foundations. I speak Hindi, English and Gujarati, and I am learning Spanish.",
    ],
    principles: {
      title: "How I work",
      items: [
        {
          title: "Clarity before code",
          text: "Every project starts with understanding the people it serves and the problem it must solve.",
        },
        {
          title: "Craft in the details",
          text: "Spacing, typography, motion and performance are treated as part of the product, not an afterthought.",
        },
        {
          title: "Reliability after launch",
          text: "A website is only as good as its uptime, speed and support, so I stay accountable after the handoff.",
        },
      ],
    },
    facts: [
      { label: "Based in", value: "Gandhidham, Gujarat, India" },
      { label: "Currently", value: "Co-founder, Rann Studio" },
      { label: "Studying", value: "BCA, D.N.V. International Education Academy" },
      { label: "Languages", value: "Hindi, English, Gujarati (learning Spanish)" },
      { label: "Email", value: "prathamyatharoop@gmail.com", href: "mailto:prathamyatharoop@gmail.com" },
    ],
    beyond: {
      title: "Beyond the code",
      text: "Outside of client work, I run JB Siksha Institute, an admission consultancy, and help in my family's wholesale grains business, which keeps me close to how real businesses operate.",
    },
    portrait: "/assets/about.jpg",
  },
  stories: {
    label: "Stories",
    title: "The story so far",
    intro: "A few chapters from my journey of learning, teaching and building.",
    chapters: [
      {
        n: "01",
        title: "Teaching Python",
        text: "I began by teaching. The Python Blueprint was a six-week live online course where I guided learners from their first line of code to real programs. Explaining code to others taught me to break complex ideas into simple steps.",
      },
      {
        n: "02",
        title: "Starting Rann Studio",
        text: "With my friend Samay, I started a web development studio, first under the name Nexora and now as Rann Studio. We build websites, booking systems and e-commerce stores for businesses, working closely with every client from the first idea to launch day.",
      },
      {
        n: "03",
        title: "Learning from a family business",
        text: "Away from the screen, I help my grandfather run our family's wholesale grains shop. Watching a real business deal with customers, stock and trust every day keeps my work grounded in how businesses actually operate.",
      },
      {
        n: "04",
        title: "Building under pressure",
        text: "At a hackathon, my team of five built an AI-based resume and interview preparation assistant. As the main presenter and brainstorm lead, I learned how to turn an idea into a clear story within minutes.",
      },
      {
        n: "05",
        title: "What comes next",
        text: "I am completing my BCA and plan to pursue an MCA while continuing to build with Rann Studio. I am also learning Spanish, because I want to keep growing in every direction.",
      },
    ],
    closing: "Still writing the next chapter.",
  },
};


export const projectHref = (slug: string): string | undefined => {
  return siteConfig.features.caseStudies ? `/casestudies/${slug}` : undefined;
};


