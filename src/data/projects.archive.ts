// Not imported anywhere. Re-add projects here later.

export interface ArchivedProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ArchivedProject {
  slug: string;
  title: string;
  category: 'Websites' | 'Systems' | 'Apps';
  summary: string;
  client: string;
  role: string;
  platform?: string;
  stack: string[];
  liveUrl?: string;
  thumb: string;
  cover: string;
  gallery?: string[];
  overview: string;
  roleContribution: string;
  highlights: string[];
  challenges: ArchivedProjectChallenge[];
  outcome: string;
}

export interface ArchivedTestimonial {
  tag: string;
  quote: string;
  name: string;
  role: string;
  avatar?: string;
}

export const archivedProjects: ArchivedProject[] = [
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
    thumb: '/assets/projects/vadiya-impex.png',
    cover: '/assets/projects/vadiya-impex.png',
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

export const archivedTestimonials: ArchivedTestimonial[] = [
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
];
