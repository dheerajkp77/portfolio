export type ProjectCategory =
  | "All"
  | "Full-Stack"
  | "Real-Time"
  | "Enterprise & SaaS"
  | "Design & Canvas";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">[];
  period: string;
  role: string;
  featured?: boolean;
  visualType:
    | "gantt"
    | "chat"
    | "label"
    | "shift"
    | "canvas"
    | "radar"
    | "calendar"
    | "finance"
    | "edtech";
  highlightMetric: string;
  summary: string;
  problem: string;
  architecture: string;
  keyFeatures: string[];
  impact: string[];
  stack: string[];
  accentColor: string;
}

export interface CompactProject {
  title: string;
  tagline: string;
  stack: string[];
  badge?: string;
}

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  icon: "layout" | "database" | "server" | "sparkles";
  skills: string[];
}

export const PROFILE = {
  name: "Dheeraj",
  fullName: "Dheeraj Prajapati",
  domain: "dheeraj.digismartz.in",
  url: "https://dheeraj.digismartz.in",
  handle: "dheerajkp77",
  role: "Software Developer",
  tagline: "React.js, Next.js & Node.js Engineer",
  rotatingRoles: [
    "React.js UI Architect",
    "Next.js SSR & Perf Specialist",
    "Real-Time WebSocket Builder",
    "Full-Stack Node.js Engineer",
  ],
  location: "Punjab, India",
  phone: "+91 73802 80275",
  email: "official.dheerajkp@gmail.com",
  linkedin: "https://linkedin.com/in/dheerajkp77",
  github: "https://github.com/dheerajkp77",
  availability: "Available for Senior Frontend & Full-Stack Roles",
  summary:
    "Frontend-focused software developer with 4+ years of experience building scalable web applications using React.js, Next.js, JavaScript, and TypeScript. Skilled in UI architecture, state management, REST API & WebSocket integration, and performance optimization — with hands-on Node.js backend delivery and AI-assisted engineering workflows.",
  stats: [
    { value: "4+", label: "Years Exp" },
    { value: "50%", label: "Faster Loads" },
    { value: "40%", label: "Engagement Lift" },
    { value: "3,700+", label: "Prod Commits" },
  ],
} as const;

export const TECH_MARQUEE_ROW_1 = [
  "React 19",
  "Next.js 16 (SSR/SSG)",
  "TypeScript",
  "Redux Toolkit",
  "TanStack Query",
  "Zustand",
  "Tailwind CSS v4",
  "Framer Motion",
  "Socket.IO",
  "Agora RTC",
];

export const TECH_MARQUEE_ROW_2 = [
  "Node.js",
  "Express 5",
  "PostgreSQL",
  "Supabase",
  "MongoDB",
  "Docker Compose",
  "FullCalendar",
  "MapLibre GL",
  "Stripe & Paystack",
  "Firebase FCM",
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "lumaflo-platform",
    title: "Lumaflo.io Coaching Platform",
    subtitle: "Flagship enterprise coaching, analytics & insights web application",
    category: ["Enterprise & SaaS", "Full-Stack"],
    period: "2024 – 2026",
    role: "Lead Frontend Engineer",
    featured: true,
    visualType: "finance",
    highlightMetric: "1,930 Commits · 1,360+ PRs Shipped",
    summary:
      "Primary frontend architect on Lumaflo.io across 1,930+ production commits — delivering coach workflows, performance insights, Material UI design systems, Google OAuth, date-picker scheduling, and Redux Toolkit state architecture.",
    problem:
      "Scaling a rapidly evolving multi-module coaching and insights product across dev and production environments required strict component reusability, fast rendering, and zero regression across 1,300+ pull requests.",
    architecture:
      "React + Redux Toolkit + Material UI (MUI & MUI X Date Pickers) + Emotion + Headless UI + Google OAuth + Axios REST pipelines with disciplined branch/release hygiene.",
    keyFeatures: [
      "End-to-end coach dashboards, insights modules, and production/dev parity checks",
      "Modular MUI & Emotion component library with custom theming and date-pickers",
      "Normalized Redux Toolkit store managing complex asynchronous client data",
      "Google OAuth onboarding and sustained delivery across 1,360+ merged PRs",
    ],
    impact: [
      "Largest sustained engineering ownership: 1,930+ verified production commits",
      "Drove measurable frontend efficiency, load-time reduction, and user engagement gains",
    ],
    stack: [
      "React.js",
      "Redux Toolkit",
      "Material UI",
      "Emotion",
      "Google OAuth",
      "Axios",
    ],
    accentColor: "#ff3b00",
  },
  {
    id: "custom-gantt-library",
    title: "Custom Gantt Chart Library",
    subtitle: "Zero-bloat interactive scheduling engine built from scratch",
    category: ["Design & Canvas", "Real-Time"],
    period: "2025",
    role: "Lead Frontend Engineer",
    featured: true,
    visualType: "gantt",
    highlightMetric: "Client Appreciation · 0 Gantt Deps",
    summary:
      "Architected a custom drag-and-drop project scheduling library from the ground up in Next.js and Redux to overcome rigid styling, performance bottlenecks, and licensing limits of off-the-shelf Gantt libraries.",
    problem:
      "Existing third-party Gantt libraries struggled with dynamic timeline zooming, real-time collaborative updates, and custom business rules around task dependencies and resource lanes.",
    architecture:
      "Built a virtualized timeline grid with pointer-driven drag/resize primitives, normalized Redux state slices for O(1) task lookups, and optimistic real-time sync.",
    keyFeatures: [
      "Smooth drag-and-drop task repositioning and edge-resize duration controls",
      "Dynamic timeline scales with instant dependency and progress recalculation",
      "Real-time collaborative updates without full-grid re-renders",
      "Modular, themeable React component API reusable across client modules",
    ],
    impact: [
      "Eliminated third-party library constraints and licensing overhead",
      "Received direct client appreciation for responsiveness and UX polish",
    ],
    stack: ["Next.js", "React", "Redux Toolkit", "TypeScript", "CSS Grid"],
    accentColor: "#10b981",
  },
  {
    id: "circle-match",
    title: "Circle Match Platform",
    subtitle: "Real-time social matching, clarification threads & video platform",
    category: ["Real-Time", "Full-Stack"],
    period: "2025 – 2026",
    role: "Lead Frontend & Full-Stack Contributor",
    featured: true,
    visualType: "chat",
    highlightMetric: "566+ Commits · Web, Admin & API",
    summary:
      "Built the Next.js consumer app, React admin console, and Node.js backend features for a circle-based matching platform featuring vote-driven clarification messaging, real-time chat, Agora video, and Stripe billing.",
    problem:
      "Users needed nuanced, real-time group clarification threads triggered automatically when circle members cast UNSURE votes, alongside strict profile privacy and multi-step onboarding.",
    architecture:
      "Next.js frontend powered by TanStack Query for server state and Zustand for UI/session state, paired with Socket.IO real-time messaging, Agora RTC, and an Express/Node backend.",
    keyFeatures: [
      "Real-time clarification messaging with vote-based routing and optimistic message mutations",
      "Validated backend clarification thread creation specifically for UNSURE votes",
      "Multi-step profile unlock, dealbreaker matching, and circle setup workflows",
      "Self-paused account reactivation, deleted-account recovery, and admin moderation tools",
    ],
    impact: [
      "Delivered end-to-end across consumer web, admin dashboard, and backend APIs",
      "Seamless real-time messaging and media calls with resilient session handling",
    ],
    stack: [
      "Next.js",
      "TanStack Query",
      "Zustand",
      "Socket.IO",
      "Agora RTC",
      "Stripe",
      "Node.js",
    ],
    accentColor: "#06b6d4",
  },
  {
    id: "prep-food-labeling",
    title: "PrepGuardin — Food Labeling",
    subtitle: "Multi-tenant restaurant label designer, nutrition tables & print suite",
    category: ["Design & Canvas", "Enterprise & SaaS", "Full-Stack"],
    period: "2024 – 2026",
    role: "Core Frontend & Backend Engineer",
    featured: true,
    visualType: "label",
    highlightMetric: "462+ Commits · 4 Production Apps",
    summary:
      "Delivered a multi-app restaurant label-printing ecosystem (Restaurant Portal, Admin Console, and Node.js APIs) enabling kitchens to design custom food labels, generate compliant nutritional tables, and print on demand.",
    problem:
      "Restaurants needed an intuitive visual editor to customize label layouts, fonts, barcodes, and black-and-white thermal-ready nutrition tables across multi-language kitchen teams.",
    architecture:
      "React + Redux Toolkit + TanStack Query across restaurant and admin portals, with React-DnD & React-RnD canvas positioning, html-to-image export, i18next localization, Firebase notifications, and automated 90-day backend data retention.",
    keyFeatures: [
      "Interactive drag-and-resize custom label designer with barcode and custom text controls",
      "Thermal-printer-ready black-and-white nutritional table preview engine",
      "Multi-language support (i18next), Firebase Cloud Messaging alerts, and order email pipelines",
      "Automated 90-day backend data cleanup and centralized admin catalog management",
    ],
    impact: [
      "Delivered on schedule across restaurant client, admin panel, and two backend services",
      "Adopted in daily restaurant operations for fast, compliant food labeling",
    ],
    stack: [
      "React.js",
      "Redux Toolkit",
      "React-DnD",
      "i18next",
      "Firebase",
      "Node.js",
      "Express",
    ],
    accentColor: "#f59e0b",
  },
  {
    id: "calendar-scheduler",
    title: "CalendarScheduler Platform",
    subtitle: "Enterprise client-request scheduling & FullCalendar workflow engine",
    category: ["Enterprise & SaaS", "Real-Time"],
    period: "2024 – 2026",
    role: "Lead Frontend Developer",
    featured: true,
    visualType: "calendar",
    highlightMetric: "149 Commits · TanStack + FullCalendar",
    summary:
      "Engineered a high-throughput scheduling and client-request management platform using FullCalendar, Redux Toolkit, TanStack Query, and Firebase for real-time appointment orchestration.",
    problem:
      "Service teams needed unified day/week/timegrid/list views with instant client request booking, conflict-free slot selection, and synchronized server caching.",
    architecture:
      "React + FullCalendar (daygrid, timegrid, list, interaction) + Redux Toolkit + TanStack Query + Formik + Firebase notifications.",
    keyFeatures: [
      "Interactive multi-view calendar with drag/drop slot interaction and Flatpickr controls",
      "Dedicated client request workflows and real-time booking updates",
      "Migrated and stabilized TanStack Query data-fetching & cache invalidation pipelines",
      "Firebase live alerts and responsive scheduling dashboards",
    ],
    impact: [
      "Shipped 149+ production commits and major TanStack Query performance upgrades",
      "Reduced scheduling friction with instant calendar synchronization",
    ],
    stack: [
      "React",
      "FullCalendar",
      "TanStack Query",
      "Redux Toolkit",
      "Firebase",
      "Formik",
    ],
    accentColor: "#8b5cf6",
  },
  {
    id: "jobflex",
    title: "JobFlex Workforce Suite",
    subtitle: "On-demand staffing, shift dispatch & automated timesheet approvals",
    category: ["Full-Stack", "Real-Time", "Enterprise & SaaS"],
    period: "2025 – 2026",
    role: "Full-Stack Engineer",
    featured: true,
    visualType: "shift",
    highlightMetric: "122 Commits · Web, Admin & Backend",
    summary:
      "Engineered features across the Next.js web app, React/Vite admin portal, and Express 5 backend for a flexible staffing marketplace with live shift notifications, maps, digital signatures, and auto-approved timesheets.",
    problem:
      "Coordinating last-minute shift replacements, verifying worker hours, and notifying managers in real time created manual bottlenecks and payroll delays.",
    architecture:
      "Next.js + Redux Toolkit (with encrypted persistence) + TanStack Query + Socket.IO + Google Maps API on the frontend, backed by a modular Express 5 REST & WebSocket service.",
    keyFeatures: [
      "Automated timesheet approval workflows and shift hour validation",
      "Real-time push and in-app notification system via Socket.IO and Firebase",
      "Location-aware shift discovery using Google Maps and Places Autocomplete",
      "Digital signature capture and multi-step onboarding forms with Formik & Yup",
    ],
    impact: [
      "Streamlined shift fulfillment and eliminated manual timesheet bottlenecks",
      "Unified notification reliability across worker, employer, and admin portals",
    ],
    stack: [
      "Next.js",
      "React",
      "Redux Toolkit",
      "Socket.IO",
      "Google Maps",
      "Express 5",
    ],
    accentColor: "#3b82f6",
  },
  {
    id: "stitch-design-suite",
    title: "Stitch Design Suite",
    subtitle: "Browser-based embroidery CAD studio & design persistence platform",
    category: ["Design & Canvas", "Full-Stack"],
    period: "2026",
    role: "Frontend Architect & Full-Stack Engineer",
    featured: true,
    visualType: "canvas",
    highlightMetric: "108 Commits · High-FPS Canvas UI",
    summary:
      "Built and performance-tuned a browser-based embroidery design studio in React 19 and Express, featuring interactive color/stitch tools, project persistence, OTP authentication, and embroidery file import/export.",
    problem:
      "Complex canvas-based embroidery editing tools suffered from frame drops, sluggish tool switching, and heavy asset payloads during real-time manipulation.",
    architecture:
      "React 19 + Vite + Zustand + TanStack Query + Zod on the frontend with aggressive memoization and asset optimization, paired with an Express REST API for OTP auth and design persistence.",
    keyFeatures: [
      "High-responsiveness interactive embroidery toolset and hexagon color picker",
      "End-to-end embroidery file import/export and cloud project persistence",
      "Email OTP registration, login, and password reset workflows",
      "Major performance, accessibility, and bundle optimization pass",
    ],
    impact: [
      "Dramatically improved tool responsiveness and eliminated lint/render bottlenecks",
      "Delivered full-stack persistence and secure OTP auth in a unified monorepo",
    ],
    stack: [
      "React 19",
      "Vite",
      "Zustand",
      "TanStack Query",
      "Zod",
      "Node.js",
      "Express",
    ],
    accentColor: "#ec4899",
  },
  {
    id: "safeguard-360",
    title: "SafeGuard 360",
    subtitle: "Real-time travel risk monitoring, interactive maps & SOS alerts",
    category: ["Real-Time", "Full-Stack"],
    period: "2026",
    role: "Frontend & Real-Time Systems Engineer",
    featured: true,
    visualType: "radar",
    highlightMetric: "91 Commits · Mission-Critical SOS",
    summary:
      "Contributed core frontend and real-time alert workflows for a global travel safety platform combining interactive Leaflet/MapLibre geospatial maps, live trip check-ins, Firebase push alerts, and Supabase webhooks.",
    problem:
      "Travelers in high-risk regions require zero-latency SOS alerts, reliable emergency contact notifications, and resilient trip visibility even across flaky mobile sessions.",
    architecture:
      "React + Vite + Leaflet/MapLibre GL + Supabase + Firebase Cloud Messaging + Upstash Redis/QStash, with Sentry observability and AI-assisted travel decision workflows.",
    keyFeatures: [
      "Interactive geospatial trip tracking and location migration pipelines",
      "Reliable SOS emergency alert triggers and mobile check-in notifications",
      "Resilient session restoration keeping active trips visible without flicker",
      "Push notification delivery integrated with Supabase webhooks and Firebase",
    ],
    impact: [
      "Hardened mission-critical SOS and trip-ordering reliability across deployments",
      "Delivered real-time situational awareness with interactive map visualizations",
    ],
    stack: [
      "React",
      "MapLibre GL",
      "Leaflet",
      "Supabase",
      "Firebase",
      "TypeScript",
    ],
    accentColor: "#ef4444",
  },
  {
    id: "pcs-tally",
    title: "PCS Tally Accounting Suite",
    subtitle: "Multi-industry GAAP accounting, EVV payroll & finance automation",
    category: ["Enterprise & SaaS", "Full-Stack"],
    period: "2026",
    role: "Full-Stack Engineer",
    visualType: "finance",
    highlightMetric: "Dockerized · 22 Industries · GAAP Ready",
    summary:
      "Built and containerized a full-stack accounting and home-care finance platform featuring QuickBooks chart-of-accounts imports, DataPay payroll GL mapping, EVV payroll, multi-company compliance alerts, and bot autopilot.",
    problem:
      "Home-care and multi-entity finance teams needed QuickBooks-grade GAAP accounting with EVV payroll reconciliation, bulk CSV imports, and streamlined Docker deployment.",
    architecture:
      "React + Vite + Zustand + TanStack Query + React Hook Form/Zod frontend communicating with a Node.js, Express, and Mongoose/MongoDB backend orchestrated via Docker Compose.",
    keyFeatures: [
      "QuickBooks Chart of Accounts & DataPay GL import with downloadable sample templates",
      "Home-care EVV payroll, approvals, cash/accrual toggle, and multi-year comparisons",
      "End-to-end verified finance modules with unified design tokens",
      "Production Dockerfiles and Docker Compose setup with persistent MongoDB volumes",
    ],
    impact: [
      "Achieved full UI/UX parity across complex accounting, payroll, and compliance modules",
      "One-command containerized deployment via Docker Compose",
    ],
    stack: [
      "React",
      "Zustand",
      "TanStack Query",
      "Express",
      "MongoDB",
      "Docker",
    ],
    accentColor: "#14b8a6",
  },
  {
    id: "examprep-ng",
    title: "ExamPrep NG & CEIP Academia",
    subtitle: "Next.js 16 EdTech suite, Azure MSAL scheduling & Paystack billing",
    category: ["Full-Stack", "Enterprise & SaaS"],
    period: "2026",
    role: "Full-Stack Engineer",
    visualType: "edtech",
    highlightMetric: "Next.js 16 · React 19 · Azure MSAL",
    summary:
      "Built modern education platforms including ExamPrep NG (student dashboards, timed lessons, past-question drills, Paystack subscriptions) and CEIP Academia (FullCalendar substitution engine, Azure MSAL SSO, roster sync & Docker).",
    problem:
      "Schools and exam candidates needed reliable progress-gated learning, automated teacher substitution rosters, and localized subscription workflows.",
    architecture:
      "Next.js 16 App Router + React 19 + Tailwind v4 + Express 5 + MongoDB/Supabase, with Azure MSAL authentication, jsPDF/XLSX exports, and Docker Compose.",
    keyFeatures: [
      "Real-time lesson time tracking, progress-verified completion, and missed-session alerts",
      "Paystack subscription billing and unified student/admin portals",
      "Academic substitution scheduling with Azure MSAL SSO and bulk Excel roster import",
      "One-click PDF and Excel schedule exports",
    ],
    impact: [
      "Completed milestone audit fixes across onboarding, practice, and billing flows",
      "Containerized multi-service deployments for predictable rollouts",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "Tailwind v4",
      "Express 5",
      "Azure MSAL",
      "Supabase",
    ],
    accentColor: "#22c55e",
  },
];

export const MORE_PROJECTS: CompactProject[] = [
  {
    title: "PrecisionOnTheCall",
    tagline:
      "108+ commits shipping production React web application, authentication/login flows, and responsive UI.",
    stack: ["React.js", "React Router", "Axios", "Testing Library"],
    badge: "108 Commits",
  },
  {
    title: "PR Publisher Suite",
    tagline:
      "58 commits across publisher web app and admin portal featuring CKEditor rich publishing workflows.",
    stack: ["React.js", "CKEditor", "REST APIs"],
    badge: "58 Commits",
  },
  {
    title: "Gym Management Platform",
    tagline:
      "Client profiles, custom diet schedules, fee tracking, and online class management.",
    stack: ["React.js", "Redux", "REST APIs"],
    badge: "Rising Star Award",
  },
  {
    title: "Perked Admin & CMS",
    tagline:
      "51+ commits building CMS integration, rich-text React Quill editing, Recharts analytics, and admin moderation.",
    stack: ["React", "TanStack Query", "Recharts", "Quill"],
    badge: "51 Commits",
  },
  {
    title: "Pet Clinic Management",
    tagline:
      "Appointment scheduling, pet medical records, prescription refills, notifications, and virtual consultations.",
    stack: ["React.js", "Redux", "Notifications"],
    badge: "Healthcare",
  },
  {
    title: "Swinging Iron Growth Platform",
    tagline:
      "Wellness & golf club growth suite with AI receptionist, trial booking, role-based auth, and Supabase CRM.",
    stack: ["Next.js", "Supabase", "TanStack Query", "Recharts"],
    badge: "CRM & AI",
  },
  {
    title: "Umbrelix Legal-Help Platform",
    tagline:
      "Bilingual (EN/ES) legal-help platform matching clients with verified attorneys via Next.js 15 & PostgreSQL.",
    stack: ["Next.js 15", "TypeScript", "Tailwind v4", "PostgreSQL"],
    badge: "Bilingual",
  },
  {
    title: "EuroPredictor & iShoppo & Scraper",
    tagline:
      "Subscription analytics console (EuroPredictor), merchant promo portal (iShoppo), Google Maps lead scraper & Bible Scripture app.",
    stack: ["React 19", "Zustand", "Prisma", "PostgreSQL"],
    badge: "4 Apps",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "iTechnolabs Pvt. Ltd.",
    location: "Mohali, Punjab",
    role: "React.js Developer",
    period: "May 2024 – Dec 2026",
    current: true,
    summary:
      "Leading frontend architecture and full-stack feature delivery across SaaS, real-time messaging, scheduling, and enterprise web platforms.",
    highlights: [
      "Built reusable, modular React components and state management solutions using Redux Toolkit, Context API, Zustand, and TanStack Query — driving a 30% improvement in project efficiency.",
      "Reduced application load time by 50% and boosted user engagement by 40% through lazy loading, code splitting, and rendering optimizations.",
      "Integrated REST APIs and WebSockets (Socket.IO) for asynchronous and real-time experiences; implemented Next.js SSR and SSG for SEO and speed.",
      "Delivered full-stack Node.js/Express features and Docker Compose setups across multi-app production deployments.",
    ],
    tech: [
      "React.js",
      "Next.js (SSR/SSG)",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "Zustand",
      "WebSockets",
      "Node.js",
      "Docker",
    ],
  },
  {
    company: "ToXSL Technologies Pvt. Ltd.",
    location: "Mohali, Punjab",
    role: "React.js Developer",
    period: "Jun 2022 – May 2024",
    summary:
      "Engineered scalable React web applications across healthcare, fitness, and service domains with a focus on maintainability and timely delivery.",
    highlights: [
      "Developed scalable React interfaces using JavaScript (ES6+), HTML5, and CSS3; architected reusable component libraries and predictable state flows.",
      "Integrated complex REST APIs, third-party SDKs, and asynchronous workflows across production web apps (including Pet Clinic & Gym Management platforms).",
      "Earned the Rising Star Award for timely, high-quality delivery of the Gym Management platform.",
    ],
    tech: [
      "React.js",
      "Redux",
      "JavaScript (ES6+)",
      "HTML5 / CSS3",
      "React Bootstrap",
      "REST APIs",
    ],
  },
  {
    company: "Meander Software Pvt. Ltd.",
    location: "Kharar, Punjab",
    role: "React.js Intern",
    period: "Jan 2022 – Jun 2022",
    summary:
      "Kickstarted frontend engineering career contributing production UI modules on live client projects.",
    highlights: [
      "Contributed responsive React interfaces on real-world web applications while mastering component architecture, state management, and modern JavaScript.",
    ],
    tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Git"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend & UI Architecture",
    subtitle: "Component systems, SSR/SSG & high-FPS rendering",
    icon: "layout",
    skills: [
      "React.js (18 / 19)",
      "Next.js (App Router, SSR, SSG)",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5 & CSS3",
      "React Bootstrap",
      "Canvas & Drag-and-Drop UIs",
    ],
  },
  {
    title: "State, Data & Forms",
    subtitle: "Predictable client state, caching & schema validation",
    icon: "database",
    skills: [
      "Redux Toolkit",
      "TanStack Query (React Query)",
      "Zustand",
      "Context API",
      "Formik & Yup",
      "React Hook Form & Zod",
      "Optimistic Mutations",
      "Code Splitting & Lazy Loading",
    ],
  },
  {
    title: "Backend, Real-Time & DevOps",
    subtitle: "API integration, live sockets & containerized delivery",
    icon: "server",
    skills: [
      "Node.js & Express",
      "REST APIs",
      "WebSockets / Socket.IO",
      "MongoDB & Mongoose",
      "PostgreSQL & Supabase",
      "MySQL",
      "Docker & Docker Compose",
      "Git & CI Workflows",
    ],
  },
  {
    title: "AI-Assisted Engineering",
    subtitle: "Accelerated delivery with rigorous quality standards",
    icon: "sparkles",
    skills: [
      "AI-Assisted Code Generation",
      "Automated Debugging",
      "Architectural Refactoring",
      "PR & Code Review Audits",
      "End-to-End Test Hardening",
      "Performance Profiling",
    ],
  },
];

export const EDUCATION = {
  degree: "B.Tech. in Electronics and Communication Engineering",
  institution: "Chandigarh Engineering College, Landran, Punjab",
  period: "2018 – 2022",
};

export const AWARDS = [
  {
    title: "Rising Star Award",
    context: "ToXSL Technologies Pvt. Ltd.",
    detail:
      "Recognized for timely, high-quality delivery of the Gym Management platform.",
  },
  {
    title: "Client Appreciation",
    context: "Custom Gantt Chart Library",
    detail:
      "Commended by client stakeholders for building a custom drag-and-drop scheduling engine from scratch.",
  },
];
