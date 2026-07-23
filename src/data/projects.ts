export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  problem?: string;
  solution?: string;
  duration?: string;
  liveDemo?: string;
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
  development?: string;
  results: string[];
  review?: string;
  reviewer?: string;
  tech: string[];
  metric: { value: string; label: string };
};

/** Portfolio projects with category-relevant cover images */
export const projects: Project[] = [
  {
    slug: "havenhome-furniture",
    title: "HavenHome",
    category: "Mobile E-Commerce",
    description:
      "A modern furniture marketplace app with curated discovery, category browsing, wishlist, and interactive product pages featuring 360° views, color variants, and seller chat.",
    problem:
      "Furniture retailers struggled to convert mobile shoppers without rich product visualization and a smooth browse-to-buy flow.",
    solution:
      "Cross-platform Flutter app with onboarding, offers, category filters, best-seller grids, and detailed product screens with quantity and cart actions.",
    duration: "16 weeks",
    tech: "Flutter, Dart, Firebase, Node.js, MongoDB, Stripe",
    color: "from-emerald-400 to-green-600",
    image: "/images/projects/havenhome-furniture.jpg",
    industries: ["social"],
    services: ["mobile-apps", "flutter", "android", "ios"],
  },
  {
    slug: "glowease-beauty",
    title: "GlowEase Beauty",
    category: "Beauty E-Commerce",
    description:
      "A high-conversion beauty and cosmetics storefront with category shopping, promo banners, best-seller grids, flash deals with countdown timers, and trust-first checkout cues.",
    problem:
      "A beauty brand needed a conversion-focused web shop that could showcase products, run seasonal campaigns, and build buyer confidence online.",
    solution:
      "Next.js ecommerce platform with category hubs, discount badges, ratings, summer glow deals, and secure payment / fast-delivery trust signals.",
    duration: "12 weeks",
    tech: "Next.js, React, Tailwind CSS, Node.js, PostgreSQL, Stripe",
    color: "from-lime-300 to-emerald-500",
    image: "/images/projects/glowease-beauty.jpg",
    industries: ["social"],
    services: ["web-apps", "custom-software"],
  },
  {
    slug: "pulsefit-health",
    title: "PulseFit",
    category: "Health & Fitness",
    description:
      "A health-tech mobile app for workout progress, calories, distance, heart rate insights, hydration tracking, and personalized exercise recommendations.",
    problem:
      "Users needed one place to track workouts and biometrics without jumping between fragmented fitness tools.",
    solution:
      "React Native app with dashboard progress rings, health metric cards, weekly insight charts, and guided workout start flows.",
    duration: "14 weeks",
    tech: "React Native, TypeScript, Node.js, Firebase, HealthKit, Google Fit",
    color: "from-violet-400 to-purple-600",
    image: "/images/projects/pulsefit-health.jpg",
    industries: ["healthcare"],
    services: ["mobile-apps", "android", "ios", "custom-software"],
  },
  {
    slug: "spacemagic-ai",
    title: "SpaceMagic AI",
    category: "AI Interior Design",
    description:
      "An AI-powered interior design app that helps users explore room styles, save favorites, and visualize spaces with AI/AR-assisted room scanning.",
    problem:
      "Homeowners found it hard to imagine furniture and décor in their actual rooms before buying.",
    solution:
      "Flutter app with design discovery, collections, and an AI/camera flow for smarter space visualization and inspiration browsing.",
    duration: "18 weeks",
    tech: "Flutter, Python, FastAPI, OpenAI, ARKit, ARCore, Firebase",
    color: "from-stone-300 to-amber-500",
    image: "/images/projects/spacemagic-ai.jpg",
    industries: ["real-estate", "social"],
    services: ["mobile-apps", "flutter", "ai", "ar-vr"],
  },
  {
    slug: "aurawear-fashion",
    title: "AuraWear",
    category: "Fashion E-Commerce",
    description:
      "A premium fashion ecommerce website with campaign heroes, category shopping for women/men/accessories, deal-of-the-day timers, and polished product cards.",
    problem:
      "A fashion retailer needed a brand-led storefront that could drive seasonal sales and showcase large catalogs cleanly.",
    solution:
      "React/Next.js storefront with promo banners, filtered best sellers, urgency timers, wishlist, and conversion-focused product listings.",
    duration: "14 weeks",
    tech: "Next.js, React, Tailwind CSS, Node.js, MongoDB, Stripe",
    color: "from-stone-400 to-amber-700",
    image: "/images/projects/aurawear-fashion.jpg",
    industries: ["social"],
    services: ["web-apps", "custom-software"],
  },
  {
    slug: "prohome-services",
    title: "ProHome Services",
    category: "On-Demand Services",
    description:
      "A home services booking app connecting users with verified pros for cleaning, repair, and plumbing — with offers, ratings, profiles, and one-tap booking.",
    problem:
      "Customers struggled to find trusted local professionals quickly with transparent pricing and reviews.",
    solution:
      "Flutter marketplace with location-based discovery, service categories, professional profiles, chat/call, and seamless Book Now checkout.",
    duration: "16 weeks",
    tech: "Flutter, Node.js, PostgreSQL, Firebase, Google Maps, Razorpay",
    color: "from-green-500 to-emerald-800",
    image: "/images/projects/prohome-services.jpg",
    industries: ["social"],
    services: ["mobile-apps", "flutter", "android", "ios"],
  },
  {
    slug: "sw-shopper",
    title: "SW Shopper",
    category: "E-Commerce",
    description:
      "A full-featured online shopping platform with inventory management, payment gateway integration, and real-time order tracking for a retail brand.",
    problem:
      "Outdated storefront with high cart abandonment and weak mobile conversion.",
    solution:
      "Custom React storefront, optimized checkout, and payment gateway integration.",
    duration: "14 weeks",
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
    problem:
      "Manual event registration and scheduling caused errors across venues.",
    solution:
      "Next.js platform with online registration, scheduling, and live scores.",
    duration: "12 weeks",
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
    problem: "Needed a SEO-ready multi-vendor store for accessories retail.",
    solution:
      "WooCommerce store with vendor tools, SEO, and analytics dashboard.",
    duration: "8 weeks",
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
    problem: "Courts relied on phone bookings with no digital matchmaking.",
    solution:
      "React Native app for bookings, payments, and tournament management.",
    duration: "16 weeks",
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
    problem: "Startup needed iOS/Android apps and restaurant admin before city launch.",
    solution:
      "Flutter delivery app, restaurant dashboard, and real-time rider tracking.",
    duration: "18 weeks",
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
    development:
      "14-week agile engagement with weekly demos, CI/CD on AWS, and full source-code handover.",
    results: [
      "3× increase in online revenue within 6 months",
      "45% reduction in cart abandonment",
      "Mobile conversions up 60%",
      "Page load time under 2 seconds",
    ],
    review:
      "WXIT turned our outdated store into a revenue engine. Clear communication and on-time delivery.",
    reviewer: "Founder, SW Shopper",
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
    development:
      "Discovery → UX → sprint delivery with Redis caching for live scores across 12 venues.",
    results: [
      "80% reduction in manual admin work",
      "5,000+ participants registered online",
      "Real-time scores across 12 venues",
      "99.9% uptime during peak events",
    ],
    review:
      "The platform handled peak tournament traffic without a hitch. Exactly what we needed.",
    reviewer: "Operations Lead, Trails Sports",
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
    development:
      "Cross-platform React Native build with Firebase backend and Stripe payments.",
    results: [
      "10,000+ app downloads in first 3 months",
      "70% of bookings moved to the app",
      "4.8★ average rating on app stores",
      "Tournament module used by 50+ clubs",
    ],
    review:
      "Our courts went digital overnight. Players love the booking experience.",
    reviewer: "Managing Director, Q8 Padel",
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
    development:
      "Security-first architecture, encrypted records, and EHR API integrations over 16 weeks.",
    results: [
      "99.9% platform uptime achieved",
      "3,000+ teleconsultations in year one",
      "Patient wait times reduced by 40%",
      "Zero security incidents post-launch",
    ],
    review:
      "Professional, HIPAA-aware, and reliable. We trust them with patient-facing systems.",
    reviewer: "Head of Product, HealthFirst",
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
    development:
      "PoC in 3 weeks, production RAG + Slack/helpdesk integration in 8 weeks.",
    results: [
      "40% of support tickets auto-resolved",
      "Average response time dropped from 4h to 30min",
      "Employee satisfaction score up 25%",
      "ROI achieved within 4 months",
    ],
    review:
      "Their AI team shipped a real production copilot — not a demo. Huge impact on support.",
    reviewer: "VP Engineering, DataFlow",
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
    development:
      "Python + React SOC stack with Elasticsearch ingestion and automated playbooks.",
    results: [
      "Mean time to detect threats reduced by 65%",
      "50+ clients onboarded to the platform",
      "Automated 70% of tier-1 incident responses",
      "SOC-2 audit passed on first attempt",
    ],
    review:
      "WXIT understood security workflows and delivered a SOC tool our analysts actually use.",
    reviewer: "CTO, SecureNet Solutions",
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
    development:
      "10-week fixed-scope build: Next.js LMS + Flutter student app + Zoom live classes.",
    results: [
      "20,000 students onboarded in semester one",
      "95% course completion rate",
      "Launched 3 weeks ahead of deadline",
      "Mobile app rated 4.7★ on Play Store",
    ],
    review:
      "Launched ahead of semester with web and mobile. Couldn't have done it without WXIT.",
    reviewer: "Founder, EduLearn Academy",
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
    development:
      "CRM + listings + lead scoring with agent mobile access over 12 weeks.",
    results: [
      "2.5× increase in qualified leads",
      "Agent response time under 15 minutes",
      "500+ properties listed in 6 months",
      "Virtual tours increased engagement 3×",
    ],
    review:
      "Lead response time collapsed and our agents finally have one system of truth.",
    reviewer: "Sales Director, PropertyHub",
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
    development:
      "Flutter apps + restaurant admin + rider GPS tracking for city-wide launch.",
    results: [
      "50 restaurants onboarded at launch",
      "15,000 orders in first month",
      "Average delivery time 28 minutes",
      "4.6★ rating across app stores",
    ],
    review:
      "City launch went live on schedule. Apps are stable and restaurants love the dashboard.",
    reviewer: "CEO, FoodExpress",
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
    development:
      "Dedicated React/Node engineers embedded in client sprints for 8 months.",
    results: [
      "MVP shipped 2 months ahead of schedule",
      "Successfully raised Series A funding",
      "Zero engineer churn over 8-month engagement",
      "Codebase handed off with full documentation",
    ],
    review:
      "Three senior engineers in under a week. They felt like our own team from day one.",
    reviewer: "CTO, TechStart Inc.",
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
