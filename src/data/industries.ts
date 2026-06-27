export type IndustryDetail = {
  slug: string;
  title: string;
  emoji: string;
  description: string;
  longDescription: string;
  solutions: { title: string; description: string }[];
  relatedServices: { label: string; href: string }[];
  stats: { value: string; label: string }[];
};

export const industries: IndustryDetail[] = [
  {
    slug: "cyber-security",
    title: "Cyber Security",
    emoji: "🛡️",
    description:
      "Secure applications, infrastructure, and AI systems to protect your business from evolving cyber threats.",
    longDescription:
      "Cyber threats are growing in sophistication every year. Wxit helps security firms and enterprises build SOC platforms, threat detection systems, compliance dashboards, and secure-by-design applications. From penetration-tested web apps to AI-powered anomaly detection, we deliver solutions that keep your data and users safe.",
    solutions: [
      { title: "SOC & Threat Monitoring", description: "Real-time security operations dashboards with log ingestion, alerting, and incident response workflows." },
      { title: "Secure App Development", description: "OWASP-aligned development with encryption, auth hardening, and security audits built into every sprint." },
      { title: "Compliance & Reporting", description: "Automated compliance reporting for SOC 2, GDPR, and industry-specific security standards." },
      { title: "AI-Powered Threat Detection", description: "Machine learning models that identify anomalies and automate tier-1 incident responses." },
    ],
    relatedServices: [
      { label: "Custom Software", href: "/services/custom-software" },
      { label: "AI & LLM Solutions", href: "/services/ai" },
      { label: "Cloud & DevOps", href: "/services/devops" },
    ],
    stats: [
      { value: "65%", label: "Faster threat detection" },
      { value: "SOC-2", label: "Audit-ready builds" },
      { value: "24/7", label: "Monitoring support" },
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    emoji: "⚕️",
    description:
      "HIPAA-aware health tech — telemedicine, patient portals, EHR integrations, and AI-assisted diagnostics.",
    longDescription:
      "Healthcare demands precision, security, and compliance. Wxit builds telemedicine platforms, patient portals, appointment systems, and EHR integrations that prioritize data privacy. Our team understands HIPAA-aligned architecture and delivers solutions that improve patient outcomes while reducing operational overhead.",
    solutions: [
      { title: "Telemedicine Platforms", description: "Video consultations, e-prescriptions, and secure patient-doctor communication." },
      { title: "Patient Portals", description: "Appointment booking, medical records access, and billing — all in one secure portal." },
      { title: "EHR Integration", description: "Connect with Epic, Cerner, and custom EHR systems via HL7/FHIR APIs." },
      { title: "AI Health Assistants", description: "LLM-powered triage bots and internal knowledge copilots for clinical staff." },
    ],
    relatedServices: [
      { label: "Web Applications", href: "/services/web-apps" },
      { label: "Mobile Apps", href: "/services/mobile-apps" },
      { label: "AI Solutions", href: "/services/ai" },
    ],
    stats: [
      { value: "99.9%", label: "Platform uptime" },
      { value: "40%", label: "Wait time reduction" },
      { value: "HIPAA", label: "Aligned architecture" },
    ],
  },
  {
    slug: "education",
    title: "Education",
    emoji: "🏫",
    description:
      "Learning management systems, e-learning platforms, and educational mobile apps for schools and ed-tech startups.",
    longDescription:
      "Education is transforming digitally. Wxit builds LMS platforms, virtual classroom tools, assessment engines, and student mobile apps that make learning accessible and engaging. Whether you're a university, K-12 institution, or ed-tech startup, we deliver scalable solutions that support thousands of learners.",
    solutions: [
      { title: "Learning Management Systems", description: "Course builder, video lessons, quizzes, certificates, and progress tracking." },
      { title: "Virtual Classrooms", description: "Live classes with Zoom/Teams integration, whiteboards, and attendance tracking." },
      { title: "Student Mobile Apps", description: "Cross-platform apps for assignments, notifications, and on-the-go learning." },
      { title: "Admin & Analytics", description: "Dashboards for educators to track engagement, completion rates, and outcomes." },
    ],
    relatedServices: [
      { label: "Web Applications", href: "/services/web-apps" },
      { label: "Flutter Development", href: "/services/flutter" },
      { label: "Custom Software", href: "/services/custom-software" },
    ],
    stats: [
      { value: "20K+", label: "Students onboarded" },
      { value: "95%", label: "Course completion" },
      { value: "10wk", label: "Avg. launch time" },
    ],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    emoji: "🏠",
    description:
      "Property listing platforms, CRM systems, virtual tours, and lead management for real estate businesses.",
    longDescription:
      "Real estate is competitive — speed and presentation win deals. Wxit builds property listing portals, agent CRMs, 3D virtual tour integrations, and lead scoring systems that help agencies close faster. From solo agents to large brokerages, our solutions scale with your portfolio.",
    solutions: [
      { title: "Property Listing Portals", description: "Search, filters, maps, and rich media galleries for property showcases." },
      { title: "Agent CRM", description: "Lead tracking, automated follow-ups, and performance dashboards for sales teams." },
      { title: "3D Virtual Tours", description: "Immersive property walkthroughs integrated with Three.js and Matterport APIs." },
      { title: "Mobile Agent Apps", description: "On-the-go listing management, client communication, and deal tracking." },
    ],
    relatedServices: [
      { label: "Web Applications", href: "/services/web-apps" },
      { label: "Mobile Apps", href: "/services/mobile-apps" },
      { label: "Custom Software", href: "/services/custom-software" },
    ],
    stats: [
      { value: "2.5×", label: "More qualified leads" },
      { value: "500+", label: "Properties listed" },
      { value: "3×", label: "Tour engagement" },
    ],
  },
  {
    slug: "gaming",
    title: "Gaming",
    emoji: "🎮",
    description:
      "Engaging mobile and web games, sports platforms, and tournament systems with multiplayer and analytics.",
    longDescription:
      "Gaming and sports entertainment require fast, engaging experiences. Wxit builds mobile games, sports booking platforms, tournament management systems, and leaderboards with real-time features. From casual games to competitive sports apps like Q8 Padel, we deliver products players love.",
    solutions: [
      { title: "Mobile Game Development", description: "Unity and React Native games with in-app purchases and social features." },
      { title: "Sports & Tournament Platforms", description: "Registration, scheduling, live scores, and player matchmaking." },
      { title: "Booking & Venue Apps", description: "Court, field, and facility booking with payments and availability management." },
      { title: "Analytics & Engagement", description: "Player behavior tracking, push notifications, and retention optimization." },
    ],
    relatedServices: [
      { label: "Mobile Apps", href: "/services/mobile-apps" },
      { label: "Flutter Development", href: "/services/flutter" },
      { label: "Web Applications", href: "/services/web-apps" },
    ],
    stats: [
      { value: "10K+", label: "App downloads" },
      { value: "4.8★", label: "App store rating" },
      { value: "70%", label: "Digital bookings" },
    ],
  },
  {
    slug: "food-ordering",
    title: "Food Ordering",
    emoji: "🥘",
    description:
      "Restaurant apps, multi-vendor delivery platforms, and POS integrations for the food industry.",
    longDescription:
      "The food delivery market demands speed, reliability, and great UX. Wxit builds customer-facing delivery apps, restaurant admin panels, rider tracking systems, and POS integrations. From single-restaurant apps to multi-vendor marketplaces, we help food businesses serve customers faster.",
    solutions: [
      { title: "Delivery Apps", description: "Customer apps with menu browsing, real-time tracking, and in-app payments." },
      { title: "Restaurant Dashboard", description: "Order management, menu updates, analytics, and multi-branch support." },
      { title: "Rider & Logistics", description: "GPS tracking, route optimization, and delivery assignment for fleet management." },
      { title: "POS Integration", description: "Connect with existing POS systems for seamless order flow and inventory sync." },
    ],
    relatedServices: [
      { label: "Flutter Development", href: "/services/flutter" },
      { label: "Mobile Apps", href: "/services/mobile-apps" },
      { label: "Web Applications", href: "/services/web-apps" },
    ],
    stats: [
      { value: "50+", label: "Restaurants onboarded" },
      { value: "15K", label: "Orders month one" },
      { value: "28min", label: "Avg. delivery time" },
    ],
  },
  {
    slug: "social",
    title: "Social",
    emoji: "📱",
    description:
      "Social networking apps, community platforms, content sharing, and engagement-driven mobile products.",
    longDescription:
      "Social products thrive on engagement and scale. Wxit builds community platforms, content-sharing apps, messaging features, and social commerce integrations. We focus on real-time performance, moderation tools, and growth features that help your platform build an active user base.",
    solutions: [
      { title: "Community Platforms", description: "Forums, groups, feeds, and moderation tools for growing communities." },
      { title: "Content Sharing Apps", description: "Photo, video, and story sharing with likes, comments, and discovery feeds." },
      { title: "Social Commerce", description: "Shop-within-app features, influencer tools, and payment integrations." },
      { title: "Real-Time Messaging", description: "Chat, notifications, and presence systems built on WebSockets and Firebase." },
    ],
    relatedServices: [
      { label: "Mobile Apps", href: "/services/mobile-apps" },
      { label: "Web Applications", href: "/services/web-apps" },
      { label: "Custom Software", href: "/services/custom-software" },
    ],
    stats: [
      { value: "60%", label: "Mobile conversion lift" },
      { value: "Real-time", label: "Messaging & feeds" },
      { value: "100+", label: "Social apps built" },
    ],
  },
  {
    slug: "media",
    title: "Media & Entertainment",
    emoji: "📰",
    description:
      "Streaming platforms, content management systems, event coverage apps, and media distribution solutions.",
    longDescription:
      "Media and entertainment companies need platforms that handle content at scale. Wxit builds streaming apps, CMS platforms, event live-coverage tools, and subscription management systems. From sports event coverage to OTT platforms, we deliver media products that audiences love.",
    solutions: [
      { title: "Streaming Platforms", description: "Video-on-demand and live streaming with CDN integration and DRM support." },
      { title: "Content Management", description: "Editorial workflows, publishing tools, and multi-format content distribution." },
      { title: "Event Coverage Apps", description: "Live scores, schedules, and multimedia coverage for sports and events." },
      { title: "Subscription & Monetization", description: "Paywalls, ad integration, and subscription billing for media products." },
    ],
    relatedServices: [
      { label: "Web Applications", href: "/services/web-apps" },
      { label: "Mobile Apps", href: "/services/mobile-apps" },
      { label: "Custom Software", href: "/services/custom-software" },
    ],
    stats: [
      { value: "5K+", label: "Event participants" },
      { value: "99.9%", label: "Stream uptime" },
      { value: "12", label: "Venues supported" },
    ],
  },
];

export const industriesMap = Object.fromEntries(
  industries.map((i) => [i.slug, i])
) as Record<string, IndustryDetail>;
