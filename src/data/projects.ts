export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tech: string;
  color: string;
  image?: string;
  industries: string[];
  services: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  service: string;
  serviceSlugs: string[];
  challenge: string;
  solution: string;
  results: string[];
  tech: string[];
  metric: { value: string; label: string };
};

/** Portfolio projects with category-relevant cover images */
export const projects: Project[] = [
  {
    slug: "sw-shopper",
    title: "SW Shopper",
    category: "E-Commerce",
    description:
      "A full-featured online shopping platform with inventory management, payment gateway integration, and real-time order tracking for a retail brand.",
    tech: "React, Node.js, PostgreSQL",
    color: "from-orange-400 to-amber-500",
    image: "/images/projects/sw-shopper-cover.jpg",
    industries: ["social"],
    services: ["web-apps", "custom-software"],
  },
  {
    slug: "trails-sports",
    title: "Trails Sports Events",
    category: "Sports & Events",
    description:
      "Event management platform for sports tournaments — registration, scheduling, live scores, and participant dashboards.",
    tech: "Next.js, PostgreSQL, AWS",
    color: "from-violet-400 to-purple-500",
    image: "/images/projects/trails-sports-cover.jpg",
    industries: ["gaming", "social", "media"],
    services: ["web-apps", "mobile-apps", "custom-software"],
  },
  {
    slug: "i-mobile-accessories",
    title: "I Mobile Accessories",
    category: "E-Commerce",
    description:
      "WooCommerce-powered online store for mobile accessories with multi-vendor support, SEO optimization, and analytics dashboard.",
    tech: "WordPress, WooCommerce, PHP",
    color: "from-emerald-400 to-teal-500",
    image: "/images/projects/i-mobile-accessories-cover.jpg",
    industries: ["social"],
    services: ["wordpress", "web-apps", "digital-marketing"],
  },
  {
    slug: "q8-padel",
    title: "Q8 Padel",
    category: "Sports Platform",
    description:
      "Cross-platform mobile app for padel court booking, player matchmaking, and tournament management in Kuwait.",
    tech: "React Native, Firebase, Node.js",
    color: "from-sky-400 to-blue-500",
    image: "/images/projects/q8-padel-cover.jpg",
    industries: ["gaming", "social"],
    services: ["mobile-apps", "flutter", "android", "ios"],
  },
  {
    slug: "foodexpress",
    title: "FoodExpress Delivery",
    category: "Food Ordering",
    description:
      "Multi-restaurant food delivery app with real-time tracking, payment integration, and restaurant admin panel.",
    tech: "Flutter, Node.js, Firebase, Stripe",
    color: "from-red-400 to-orange-500",
    image: "/images/projects/foodexpress-cover.jpg",
    industries: ["food-ordering"],
    services: ["mobile-apps", "flutter", "android", "web-apps"],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "sw-shopper-growth",
    title: "3× Revenue Growth for SW Shopper",
    client: "SW Shopper",
    industry: "E-Commerce",
    service: "Web Application Development",
    serviceSlugs: ["web-apps", "custom-software"],
    challenge:
      "The client needed a scalable e-commerce platform to replace their outdated website. Cart abandonment was high and mobile traffic was poorly supported.",
    solution:
      "Wxit built a custom React storefront with optimized checkout flow, mobile-first responsive design, and integrated payment gateways (Razorpay, Stripe).",
    results: [
      "3× increase in online revenue within 6 months",
      "45% reduction in cart abandonment",
      "Mobile conversions up 60%",
      "Page load time under 2 seconds",
    ],
    tech: ["React", "Node.js", "PostgreSQL", "AWS"],
    metric: { value: "3×", label: "revenue growth" },
  },
  {
    slug: "trails-sports-events",
    title: "Digitizing Sports Event Management",
    client: "Trails Sports Events",
    industry: "Sports & Events",
    service: "Web Application Development",
    serviceSlugs: ["web-apps", "custom-software"],
    challenge:
      "Manual event registration and scheduling caused errors and poor participant experience across multiple tournament locations.",
    solution:
      "We delivered a Next.js event platform with online registration, automated scheduling, live score updates, and admin dashboards for organizers.",
    results: [
      "80% reduction in manual admin work",
      "5,000+ participants registered online",
      "Real-time scores across 12 venues",
      "99.9% uptime during peak events",
    ],
    tech: ["Next.js", "PostgreSQL", "AWS", "Redis"],
    metric: { value: "80%", label: "less admin work" },
  },
  {
    slug: "q8-padel-mobile",
    title: "Q8 Padel — Court Booking at Scale",
    client: "Q8 Padel",
    industry: "Sports & Gaming",
    service: "Mobile App Development",
    serviceSlugs: ["mobile-apps", "android", "ios", "flutter", "hybrid"],
    challenge:
      "Padel courts in Kuwait relied on phone bookings. The client needed a mobile app for instant court reservations and player matchmaking.",
    solution:
      "Wxit developed a React Native app with real-time availability, in-app payments, push notifications, and a tournament module.",
    results: [
      "10,000+ app downloads in first 3 months",
      "70% of bookings moved to the app",
      "4.8★ average rating on app stores",
      "Tournament module used by 50+ clubs",
    ],
    tech: ["React Native", "Firebase", "Node.js", "Stripe"],
    metric: { value: "10K+", label: "app downloads" },
  },
  {
    slug: "healthfirst-telemedicine",
    title: "Telemedicine Platform for HealthFirst",
    client: "HealthFirst",
    industry: "Healthcare",
    service: "Custom Software Development",
    serviceSlugs: ["custom-software", "web-apps", "web-portals"],
    challenge:
      "A healthcare provider needed a secure patient portal with video consultations while maintaining HIPAA-aligned data practices.",
    solution:
      "We built a compliant patient portal with WebRTC video calls, encrypted records, appointment scheduling, and EHR API integration.",
    results: [
      "99.9% platform uptime achieved",
      "3,000+ teleconsultations in year one",
      "Patient wait times reduced by 40%",
      "Zero security incidents post-launch",
    ],
    tech: ["React", "Node.js", "AWS", "WebRTC"],
    metric: { value: "99.9%", label: "uptime" },
  },
  {
    slug: "dataflow-rag-copilot",
    title: "AI Copilot Cuts Support Load by 40%",
    client: "DataFlow Inc.",
    industry: "Technology",
    service: "AI & LLM Solutions",
    serviceSlugs: ["ai", "big-data", "staff-augmentation"],
    challenge:
      "The support team was overwhelmed with repetitive internal and customer queries. Documentation existed but was hard to search.",
    solution:
      "Wxit deployed a RAG pipeline over 2,000+ internal documents using LangChain, OpenAI, and Pinecone — integrated into Slack and the help desk.",
    results: [
      "40% of support tickets auto-resolved",
      "Average response time dropped from 4h to 30min",
      "Employee satisfaction score up 25%",
      "ROI achieved within 4 months",
    ],
    tech: ["Python", "LangChain", "OpenAI", "Pinecone", "Slack API"],
    metric: { value: "40%", label: "tickets auto-resolved" },
  },
  {
    slug: "secureshield-soc",
    title: "SOC Dashboard for Threat Response",
    client: "SecureNet Solutions",
    industry: "Cyber Security",
    service: "Custom Software Development",
    serviceSlugs: ["custom-software", "web-apps", "web-portals"],
    challenge:
      "A security firm needed a unified dashboard to monitor threats across client networks and automate incident response playbooks.",
    solution:
      "We built a custom SOC platform with real-time log ingestion, AI-powered anomaly detection, and automated alert routing.",
    results: [
      "Mean time to detect threats reduced by 65%",
      "50+ clients onboarded to the platform",
      "Automated 70% of tier-1 incident responses",
      "SOC-2 audit passed on first attempt",
    ],
    tech: ["Python", "React", "Elasticsearch", "AWS"],
    metric: { value: "65%", label: "faster threat detection" },
  },
  {
    slug: "edulearn-lms-launch",
    title: "EduLearn LMS — 20K Students Onboarded",
    client: "EduLearn Academy",
    industry: "Education",
    service: "Web & Mobile Development",
    serviceSlugs: ["web-apps", "mobile-apps", "flutter"],
    challenge:
      "An ed-tech startup needed to launch an LMS quickly with web and mobile access before the academic semester started.",
    solution:
      "Wxit delivered a Next.js LMS with course builder, live classes via Zoom API, Flutter student app, and admin analytics in 10 weeks.",
    results: [
      "20,000 students onboarded in semester one",
      "95% course completion rate",
      "Launched 3 weeks ahead of deadline",
      "Mobile app rated 4.7★ on Play Store",
    ],
    tech: ["Next.js", "Flutter", "MongoDB", "Zoom API"],
    metric: { value: "20K", label: "students onboarded" },
  },
  {
    slug: "propertyhub-crm",
    title: "PropertyHub — Leads Up 2.5×",
    client: "PropertyHub Realty",
    industry: "Real Estate",
    service: "Web Application Development",
    serviceSlugs: ["web-apps", "custom-software"],
    challenge:
      "A real estate agency lost leads due to slow follow-ups and lacked a centralized system for listings and agent performance.",
    solution:
      "We built a property CRM with listing management, 3D virtual tours, automated lead scoring, and agent mobile app.",
    results: [
      "2.5× increase in qualified leads",
      "Agent response time under 15 minutes",
      "500+ properties listed in 6 months",
      "Virtual tours increased engagement 3×",
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Three.js"],
    metric: { value: "2.5×", label: "more qualified leads" },
  },
  {
    slug: "foodexpress-delivery",
    title: "FoodExpress — 50 Restaurants Live",
    client: "FoodExpress",
    industry: "Food & Beverage",
    service: "Flutter App Development",
    serviceSlugs: ["flutter", "mobile-apps", "android"],
    challenge:
      "A food delivery startup needed iOS and Android apps plus a restaurant admin panel before a city-wide launch.",
    solution:
      "Wxit built a Flutter delivery app, restaurant dashboard, and rider tracking system with real-time GPS and Stripe payments.",
    results: [
      "50 restaurants onboarded at launch",
      "15,000 orders in first month",
      "Average delivery time 28 minutes",
      "4.6★ rating across app stores",
    ],
    tech: ["Flutter", "Node.js", "Firebase", "Stripe"],
    metric: { value: "15K", label: "orders in month one" },
  },
  {
    slug: "staff-aug-techstart",
    title: "TechStart Ships MVP 2 Months Early",
    client: "TechStart Inc.",
    industry: "Technology",
    service: "IT Staff Augmentation",
    serviceSlugs: ["staff-augmentation", "web-apps"],
    challenge:
      "A startup had product vision but only one in-house developer. They needed to ship an MVP before investor demo day.",
    solution:
      "Wxit placed three senior React/Node engineers within 48 hours. The augmented team integrated into their Slack and sprint cycles.",
    results: [
      "MVP shipped 2 months ahead of schedule",
      "Successfully raised Series A funding",
      "Zero engineer churn over 8-month engagement",
      "Codebase handed off with full documentation",
    ],
    tech: ["React", "Node.js", "PostgreSQL", "AWS"],
    metric: { value: "2×", label: "faster delivery" },
  },
];

export function getProjectsByIndustry(slug: string): Project[] {
  return projects.filter((p) => p.industries.includes(slug));
}

export function getProjectsByService(slug: string): Project[] {
  return projects.filter((p) => p.services.includes(slug));
}

export function getCaseStudiesByIndustry(slug: string): CaseStudy[] {
  const industryMap: Record<string, string[]> = {
    "cyber-security": ["Cyber Security", "Technology"],
    healthcare: ["Healthcare"],
    education: ["Education"],
    "real-estate": ["Real Estate"],
    gaming: ["Sports & Gaming", "Sports & Events"],
    "food-ordering": ["Food & Beverage"],
    social: ["E-Commerce", "Sports & Events", "Sports & Gaming"],
    media: ["Sports & Events"],
  };
  const labels = industryMap[slug] ?? [];
  return caseStudies.filter((c) => labels.includes(c.industry));
}

export function getCaseStudiesByService(slug: string): CaseStudy[] {
  const matched = caseStudies.filter((c) => c.serviceSlugs?.includes(slug));
  return matched.length > 0 ? matched : caseStudies.slice(0, 2);
}
