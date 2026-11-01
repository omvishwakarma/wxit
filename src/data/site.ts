export const siteUrl = "https://wxit.vercel.app";

export const company = {
  name: "WXIT",
  fullName: "Wxit Consultant Services Pvt Ltd",
  tagline: "Build Scalable Web, Mobile & AI Solutions",
  logo: "/images/wxit-logo.jpg",
  email: "info@wxites.com",
  phone: "(+91) 8527707674",
  phoneHref: "tel:+918527707674",
  whatsapp: "https://wa.me/918527707674",
  address: "3A-35 NIT Faridabad, 121001, (Delhi NCR), Haryana, India",
  yearsExperience: 11,
  projectsCompleted: "200+",
  clients: "50+",
  responseTime: "24 Hour",
};

export const contactPage = {
  title: "Contact Us",
  subtitle: "Let's discuss your project",
  description:
    "Share your requirements for a free consultation. We'll respond within 24 hours with next steps, timeline, and a clear estimate.",
  formServices: [
    "Web Development",
    "Mobile App Development",
    "UI/UX Design",
    "Ecommerce Development",
    "AI Automation & CRM (NEXUS)",
    "AI Solutions",
    "Digital Marketing",
    "SEO / SEM",
    "Dedicated Developers",
    "IT Staff Augmentation",
    "Maintenance & Support",
    "Other",
  ],
  budgets: [
    "Under $1,000",
    "$1,000 – $5,000",
    "$5,000 – $15,000",
    "$15,000 – $50,000",
    "$50,000+",
    "Not sure yet",
  ],
  offices: [
    {
      label: "Head Office",
      city: "Faridabad (Delhi NCR)",
      address: "3A-35 NIT Faridabad, 121001, Haryana, India",
      phone: "(+91) 8527707674",
      phoneHref: "tel:+918527707674",
      isPrimary: true,
    },
    {
      label: "Branch Office",
      city: "Noida",
      address:
        "Office No-F06, Sector-2, B69, near Metro Station Noida Sector 15, A Block, Sector 15, Noida, Uttar Pradesh 201301",
      phone: "(+91) 8527707674",
      phoneHref: "tel:+918527707674",
      mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.485305833989!2d77.3114205!3d28.585214399999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5e92a7a52b3%3A0x93ad94740bbfdc4d!2sWxit%20Consultant%20Services%20Private%20Limited!5e0!3m2!1sen!2sin!4v1782560894674!5m2!1sen!2sin",
      mapsUrl:
        "https://www.google.com/maps/place/Wxit+Consultant+Services+Private+Limited/@28.5852144,77.3114205,17z/data=!4m14!1m7!3m6!1s0x390ce5e92a7a52b3:0x93ad94740bbfdc4d!2sWxit+Consultant+Services+Private+Limited!8m2!3d28.5851812!4d77.3113594!16s%2Fg%2F11x3150gc6!3m5!1s0x390ce5e92a7a52b3:0x93ad94740bbfdc4d!8m2!3d28.5851812!4d77.3113594!16s%2Fg%2F11x3150gc6?entry=ttu",
    },
    {
      label: "International Office",
      city: "Kuwait",
      address: "Tawfiq Street, Block 10, Bld 10, Salmiya, Kuwait",
      phone: "09540902265",
      phoneHref: "tel:+9659540902265",
    },
  ],
  highlights: [
    { label: "Free Consultation", value: "No obligation" },
    { label: "Response Time", value: "Within 24 hours" },
    { label: "NDA Available", value: "On request" },
    { label: "Experience", value: "11+ years" },
  ],
};

/** Primary nav — keep it lean for conversion */
export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Digital Marketing", href: "/#digital-marketing" },
  { label: "NEXUS", href: "/services/ai-automation" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const navLinks = {
  company: {
    label: "Company",
    items: [
      { label: "About Us", href: "/about", description: "Our story and mission" },
      { label: "How We Work", href: "/about#approach", description: "Our proven process" },
      { label: "Our Team", href: "/about#team", description: "Meet the experts" },
      { label: "Careers", href: "/careers", description: "Join our growing team" },
    ],
  },
  industries: {
    label: "Industries",
    items: [
      { label: "Healthcare", href: "/industries/healthcare", emoji: "⚕️" },
      { label: "FinTech", href: "/industries#fintech", emoji: "💳" },
      { label: "Education", href: "/industries/education", emoji: "🏫" },
      { label: "Real Estate", href: "/industries/real-estate", emoji: "🏠" },
      { label: "Travel", href: "/industries#travel", emoji: "✈️" },
      { label: "Retail", href: "/industries#retail", emoji: "🛍️" },
      { label: "Manufacturing", href: "/industries#manufacturing", emoji: "🏭" },
      { label: "Logistics", href: "/industries#logistics", emoji: "🚚" },
      { label: "Construction", href: "/industries#construction", emoji: "🏗️" },
      { label: "Ecommerce", href: "/industries#ecommerce", emoji: "🛒" },
      { label: "SaaS", href: "/industries#saas", emoji: "☁️" },
      { label: "AI", href: "/services/ai", emoji: "🤖" },
    ],
  },
  services: {
    label: "Services",
    groups: [
      {
        title: "App Development",
        emoji: "📱",
        items: [
          { label: "Mobile Apps Development", href: "/services/mobile-apps" },
          { label: "Android Development", href: "/services/android" },
          { label: "iPhone App Development", href: "/services/ios" },
          { label: "Flutter App Development", href: "/services/flutter" },
          { label: "Hybrid App Development", href: "/services/hybrid" },
        ],
      },
      {
        title: "Our Offering",
        emoji: "💻",
        items: [
          { label: "Custom Software Development", href: "/services/custom-software" },
          { label: "Web Application Development", href: "/services/web-apps" },
          { label: "WordPress Development", href: "/services/wordpress" },
          { label: "Web Portal Development", href: "/services/web-portals" },
        ],
      },
      {
        title: "IT & AI",
        emoji: "🚀",
        items: [
          { label: "NEXUS — AI Automation & CRM", href: "/services/ai-automation" },
          { label: "IT Staff Augmentation", href: "/services/staff-augmentation" },
          { label: "Artificial Intelligence", href: "/services/ai" },
          { label: "AR/VR Solutions", href: "/services/ar-vr" },
          { label: "Big Data & Analytics", href: "/services/big-data" },
          { label: "Business Intelligence", href: "/services/bi" },
        ],
      },
      {
        title: "Digital Marketing",
        emoji: "📣",
        items: [
          { label: "Digital Marketing", href: "/services/digital-marketing" },
          { label: "SEO", href: "/services/seo" },
          { label: "SEM & Paid Ads", href: "/services/sem" },
          { label: "Social Media Marketing", href: "/services/social-media" },
          { label: "Content Marketing", href: "/services/content-marketing" },
          { label: "Email Marketing", href: "/services/email-marketing" },
          { label: "Branding & Marketing", href: "/services/branding" },
          { label: "Performance Marketing", href: "/services/performance-marketing" },
          { label: "Analytics & CRO", href: "/services/analytics-cro" },
          { label: "Video Marketing", href: "/services/video-marketing" },
          { label: "Influencer Marketing", href: "/services/influencer-marketing" },
          { label: "Local SEO", href: "/services/local-seo" },
        ],
      },
      {
        title: "Business Support",
        emoji: "🎧",
        items: [
          { label: "24×7 HelpDesk Services", href: "/services/helpdesk" },
          { label: "Testing Automation", href: "/services/testing" },
        ],
      },
    ],
  },
};

export const stats = [
  { value: "11+", label: "Years Experience" },
  { value: "200+", label: "Projects" },
  { value: "50+", label: "Happy Clients" },
  { value: "24hr", label: "Response" },
];

export const heroTech = [
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Flutter",
];

export const homeServices = [
  {
    title: "Web Development",
    description:
      "Scalable web apps and sites with React, Next.js, and Node.js — from landing pages to enterprise platforms.",
    icon: "globe",
    href: "/services/web-apps",
  },
  {
    title: "Mobile App Development",
    description:
      "Native and cross-platform iOS & Android apps with Flutter and React Native, ready for the stores.",
    icon: "smartphone",
    href: "/services/mobile-apps",
  },
  {
    title: "UI/UX Design",
    description:
      "Product design that converts — wireframes, prototypes, and design systems your users actually enjoy.",
    icon: "palette",
    href: "/services/web-apps",
  },
  {
    title: "Ecommerce Development",
    description:
      "High-converting stores with payments, inventory, and admin dashboards built for growth.",
    icon: "shopping",
    href: "/services/web-apps",
  },
  {
    title: "AI Solutions",
    description:
      "Production LLM integrations, RAG pipelines, agents, and copilots that deliver measurable ROI.",
    icon: "brain",
    href: "/services/ai",
  },
  {
    title: "Digital Marketing",
    description:
      "SEO, paid ads, social, content, email, and CRO — a full growth stack that turns traffic into leads.",
    icon: "megaphone",
    href: "/#digital-marketing",
  },
  {
    title: "NEXUS — AI + CRM",
    description:
      "AI automation, intelligent CRM, and custom software in one system you own — not another SaaS login.",
    icon: "sparkles",
    href: "/services/ai-automation",
  },
  {
    title: "IT Staff Augmentation",
    description:
      "Scale your engineering capacity on demand. Flexible contracts, timezone overlap, zero hiring friction.",
    icon: "users",
    href: "/services/staff-augmentation",
  },
];

export const technologies = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "Python",
  "FastAPI",
  "Flutter",
  "React Native",
  "AWS",
  "Docker",
  "PostgreSQL",
  "MongoDB",
  "Firebase",
  "GraphQL",
  "Redis",
  "TypeScript",
];

export const trustBadges = [
  "React",
  "Next.js",
  "AWS",
  "Vercel",
  "Docker",
  "GitHub",
  "Google Cloud",
];

export const homepageIndustries = [
  { label: "Healthcare", href: "/industries/healthcare", emoji: "⚕️" },
  { label: "FinTech", href: "/industries", emoji: "💳" },
  { label: "Education", href: "/industries/education", emoji: "🏫" },
  { label: "Real Estate", href: "/industries/real-estate", emoji: "🏠" },
  { label: "Travel", href: "/industries", emoji: "✈️" },
  { label: "Retail", href: "/industries", emoji: "🛍️" },
  { label: "Manufacturing", href: "/industries", emoji: "🏭" },
  { label: "Logistics", href: "/industries", emoji: "🚚" },
  { label: "Construction", href: "/industries", emoji: "🏗️" },
  { label: "Ecommerce", href: "/industries", emoji: "🛒" },
  { label: "SaaS", href: "/industries", emoji: "☁️" },
  { label: "AI", href: "/services/ai", emoji: "🤖" },
];

export const whyChoose = [
  { title: "11+ Years Experience", description: "Proven delivery across startups and enterprises worldwide." },
  { title: "Dedicated Team", description: "A focused squad with a project manager assigned to you." },
  { title: "Transparent Pricing", description: "Clear estimates, no surprise invoices, flexible engagement models." },
  { title: "NDA Protection", description: "Your IP and ideas stay confidential from day one." },
  { title: "Source Code Ownership", description: "You own the code. Full handover with documentation." },
  { title: "Agile Development", description: "Sprint-based delivery with demos and feedback loops." },
  { title: "Weekly Reports", description: "Progress, blockers, and next steps — every week." },
  { title: "Timezone Support", description: "Overlap with US, UK, Canada, UAE, and APAC working hours." },
  { title: "Fast Delivery", description: "Ship MVPs and features without the hiring bottleneck." },
  { title: "Post Launch Support", description: "Maintenance, monitoring, and iteration after go-live." },
];

export const process = [
  { title: "Discovery", description: "Understand goals, users, constraints, and success metrics." },
  { title: "Planning", description: "Scope, architecture, timeline, and engagement model." },
  { title: "UI/UX", description: "Wireframes and high-fidelity designs that convert." },
  { title: "Development", description: "Agile sprints with clean, documented code." },
  { title: "Testing", description: "QA, performance, security, and device coverage." },
  { title: "Deployment", description: "CI/CD, cloud setup, and production launch." },
  { title: "Support", description: "Monitoring, fixes, and continuous improvement." },
];

export const conversionTrust = [
  "5-star client rating",
  "Response within 24 hours",
  "Free consultation",
  "NDA available",
  "Dedicated project manager",
  "Post-launch support",
];

export const staffAugmentation = {
  roles: [
    { title: "Full-Stack Developers", stack: "React, Node.js, Python" },
    { title: "AI / ML Engineers", stack: "OpenAI, LangChain, PyTorch" },
    { title: "Mobile Developers", stack: "React Native, Flutter, Swift" },
    { title: "DevOps Engineers", stack: "AWS, Docker, Kubernetes" },
    { title: "QA & Automation", stack: "Selenium, Cypress, Jest" },
    { title: "UI/UX Designers", stack: "Figma, Design Systems" },
  ],
  steps: [
    {
      title: "Share your requirements",
      description: "Tell us the skills, seniority, and timeline you need. We'll match candidates within 48 hours.",
    },
    {
      title: "Interview & select",
      description: "Review profiles, conduct interviews, and pick engineers who fit your team culture and tech stack.",
    },
    {
      title: "Onboard & integrate",
      description: "Your dedicated resources join your Slack, standups, and sprint cycles — working as an extension of your team.",
    },
    {
      title: "Scale up or down",
      description: "Add more engineers as you grow, or scale back when projects wrap. Full flexibility, zero friction.",
    },
  ],
  benefits: [
    "Reduce hiring time by 70%",
    "No recruitment overhead",
    "Flexible monthly contracts",
    "Timezone overlap guaranteed",
  ],
};

export const aiCapabilities = [
  {
    title: "LLM Integration",
    description:
      "Connect GPT-4, Claude, Gemini, and open-source models to your products with secure, production-grade APIs.",
    tags: ["OpenAI", "Anthropic", "Llama", "Mistral"],
  },
  {
    title: "RAG & Knowledge Bases",
    description:
      "Build intelligent search and Q&A over your documents, databases, and internal knowledge with retrieval-augmented generation.",
    tags: ["Pinecone", "Weaviate", "LangChain", "Vector DB"],
  },
  {
    title: "AI Agents & Copilots",
    description:
      "Autonomous agents that handle workflows — from customer support to data processing — across your business tools.",
    tags: ["Agents", "Copilots", "Tool Use", "Workflows"],
  },
  {
    title: "Fine-Tuning & Custom Models",
    description:
      "Train models on your proprietary data for domain-specific accuracy, compliance, and performance.",
    tags: ["Fine-tuning", "LoRA", "Custom Models", "Evals"],
  },
  {
    title: "MCP & API Orchestration",
    description:
      "Wire AI assistants to your existing systems through Model Context Protocol and governed API layers.",
    tags: ["MCP", "REST APIs", "Webhooks", "SDK"],
  },
  {
    title: "AI Strategy & Consulting",
    description:
      "From proof-of-concept to production rollout — we help you identify high-ROI AI use cases and execute them.",
    tags: ["PoC", "Roadmap", "Governance", "ROI"],
  },
];

export const developmentOfferings = [
  {
    title: "Web Application Development",
    description: "Scalable web apps with React, Next.js, and Node.js — from MVPs to enterprise platforms.",
    href: "/services/web-apps",
  },
  {
    title: "Mobile App Development",
    description: "Native and cross-platform apps for iOS and Android with Flutter and React Native.",
    href: "/services/mobile-apps",
  },
  {
    title: "Custom Software Development",
    description: "Bespoke software, APIs, and integrations tailored to your business logic.",
    href: "/services/custom-software",
  },
  {
    title: "Cloud & DevOps",
    description: "AWS, Azure, and GCP infrastructure with CI/CD pipelines and monitoring.",
    href: "/services/devops",
  },
];

export const services = [
  {
    title: "Web App Development",
    description:
      "Full-stack development with responsive design. We deliver perfect web solutions with speedy product-to-market delivery.",
    features: ["Full-stack development", "Responsive web design", "Scalable architecture"],
    icon: "globe",
    href: "/services/web-apps",
  },
  {
    title: "Mobile App Development",
    description:
      "Modern, feature-rich solutions for Android, iOS, and cross-platform. We build excellent wearable solutions too.",
    features: ["Native & cross-platform", "UI/UX excellence", "App store deployment"],
    icon: "smartphone",
    href: "/services/mobile-apps",
  },
  {
    title: "AI & Machine Learning",
    description:
      "Cutting-edge AI solutions to upgrade your business. From automation to intelligent analytics.",
    features: ["Custom AI models", "Process automation", "Data analytics"],
    icon: "brain",
    href: "/services/ai",
  },
  {
    title: "Digital Marketing",
    description:
      "Result-driven digital marketing to grow your business with measurable ROI and worldwide presence.",
    features: ["SEO & SEM", "Social media", "Content strategy"],
    icon: "megaphone",
    href: "/services/digital-marketing",
  },
];

export const approach = [
  {
    title: "Assess & Align",
    description:
      "We map your technical gaps — whether you need engineers, AI capabilities, or a full product build — and design a engagement model that fits.",
  },
  {
    title: "Deploy Talent Fast",
    description:
      "Pre-vetted engineers and AI specialists onboarded into your tools, processes, and culture within days — not the months traditional hiring takes.",
  },
  {
    title: "Build & Iterate",
    description:
      "Ship features, integrate LLMs, and scale infrastructure with a team that works as your own — with full transparency and agile delivery.",
  },
  {
    title: "Scale on Demand",
    description:
      "Ramp up for a product launch, add AI expertise for a sprint, or scale down when priorities shift. Flexible contracts, zero lock-in.",
  },
];

export const portfolio = [
  {
    title: "HavenHome",
    category: "Mobile E-Commerce",
    tech: "Flutter, Firebase, Node.js",
    color: "from-emerald-400 to-green-600",
    image: "/images/projects/havenhome-furniture.jpg",
  },
  {
    title: "GlowEase Beauty",
    category: "Beauty E-Commerce",
    tech: "Next.js, Node.js, Stripe",
    color: "from-lime-300 to-emerald-500",
    image: "/images/projects/glowease-beauty.jpg",
  },
  {
    title: "PulseFit",
    category: "Health & Fitness",
    tech: "React Native, Firebase",
    color: "from-violet-400 to-purple-600",
    image: "/images/projects/pulsefit-health.jpg",
  },
  {
    title: "SpaceMagic AI",
    category: "AI Interior Design",
    tech: "Flutter, Python, OpenAI",
    color: "from-stone-300 to-amber-500",
    image: "/images/projects/spacemagic-ai.jpg",
  },
  {
    title: "AuraWear",
    category: "Fashion E-Commerce",
    tech: "Next.js, React, Stripe",
    color: "from-stone-400 to-amber-700",
    image: "/images/projects/aurawear-fashion.jpg",
  },
  {
    title: "ProHome Services",
    category: "On-Demand Services",
    tech: "Flutter, Node.js, Maps",
    color: "from-green-500 to-emerald-800",
    image: "/images/projects/prohome-services.jpg",
  },
];

export const testimonials = [
  {
    quote:
      "Working with WXIT was fantastic. They placed three senior React developers on our team in under a week and helped us ship our MVP two months ahead of schedule.",
    author: "Sarah Mitchell",
    role: "CTO, TechStart Inc.",
    country: "USA",
    rating: 5,
    metric: "2×",
    metricLabel: "faster delivery",
  },
  {
    quote:
      "Their AI team built a custom RAG pipeline over our internal docs. Our support team now resolves 40% of tickets automatically with the LLM copilot they delivered.",
    author: "Rajesh Kumar",
    role: "VP Engineering, DataFlow",
    country: "India",
    rating: 5,
    metric: "40%",
    metricLabel: "tickets auto-resolved",
  },
  {
    quote:
      "We augmented our team with WXIT's AI engineers for a 6-month LLM integration project. The quality, English communication, and weekly updates were outstanding.",
    author: "Emma Thompson",
    role: "Head of Product, HealthFirst",
    country: "UK",
    rating: 5,
    metric: "6mo",
    metricLabel: "engagement, zero churn",
  },
];

export const blogPosts = [
  {
    title: "We emerged as one of the leading mobile app development companies in the world.",
    category: "Mobile App Development",
    date: "May 20, 2023",
    href: "/blog/mobile-app-leaders",
  },
  {
    title: "Believing in experimenting with latest technology and provide your business a worldwide presence.",
    category: "Web Application Development",
    date: "May 20, 2023",
    href: "/blog/latest-technology",
  },
  {
    title: "Grow Your Business with Result Driven Digital Marketing Agency",
    category: "Digital Marketing",
    date: "May 20, 2023",
    href: "/blog/digital-marketing",
  },
];

/** Client logos from wxites.com "Our Collaborators" section */
export const trustedLogos = [
  { name: "Collaborator", src: "/images/logos/collaborator-01.jpg", width: 100, height: 100 },
  { name: "Collaborator", src: "/images/logos/collaborator-02.jpg", width: 100, height: 100 },
  { name: "Collaborator", src: "/images/logos/collaborator-03.jpg", width: 100, height: 100 },
  { name: "Collaborator", src: "/images/logos/collaborator-04.jpg", width: 100, height: 100 },
  { name: "Collaborator", src: "/images/logos/collaborator-05.jpg", width: 100, height: 100 },
  { name: "Collaborator", src: "/images/logos/collaborator-06.jpg", width: 100, height: 100 },
  { name: "Collaborator", src: "/images/logos/collaborator-07.jpg", width: 100, height: 100 },
  { name: "Collaborator", src: "/images/logos/collaborator-08.jpg", width: 100, height: 100 },
  { name: "Collaborator", src: "/images/logos/collaborator-09.png", width: 100, height: 100 },
  { name: "Collaborator", src: "/images/logos/collaborator-10.jpg", width: 100, height: 100 },
  { name: "Collaborator", src: "/images/logos/collaborator-11.png", width: 100, height: 100 },
  { name: "Collaborator", src: "/images/logos/collaborator-12.png", width: 100, height: 100 },
  { name: "Collaborator", src: "/images/logos/collaborator-13.jpg", width: 100, height: 100 },
];

export const footerLinks = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/careers" },
  ],
  services: [
    { label: "Web Development", href: "/services/web-apps" },
    { label: "Mobile Apps", href: "/services/mobile-apps" },
    { label: "AI Solutions", href: "/services/ai" },
    { label: "NEXUS AI + CRM", href: "/services/ai-automation" },
    { label: "Digital Marketing", href: "/services/digital-marketing" },
    { label: "SEO", href: "/services/seo" },
    { label: "All Services", href: "/services" },
  ],
  technologies: [
    { label: "React", href: "/#technologies" },
    { label: "Next.js", href: "/#technologies" },
    { label: "Node.js", href: "/#technologies" },
    { label: "Python", href: "/#technologies" },
    { label: "Flutter", href: "/#technologies" },
    { label: "AWS", href: "/#technologies" },
  ],
  industries: [
    { label: "Healthcare", href: "/industries/healthcare" },
    { label: "Education", href: "/industries/education" },
    { label: "Real Estate", href: "/industries/real-estate" },
    { label: "Cyber Security", href: "/industries/cyber-security" },
    { label: "All Industries", href: "/industries" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Sitemap", href: "/sitemap.xml" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms and Conditions", href: "/terms" },
    { label: "Careers", href: "/careers" },
  ],
  expertise: [
    "Mobile Application Development",
    "Android Development",
    "Hybrid App Development",
    "iPhone App Development",
    "Flutter App Development",
    "Custom Software Development",
    "Web Application Development",
    "WordPress Development",
  ],
  solutions: [
    "Digital Marketing",
    "Branding & Marketing",
    "Business Process Management",
    "24×7 Help Desk Support",
    "Business Process Automation",
    "Testing Automation",
  ],
};
