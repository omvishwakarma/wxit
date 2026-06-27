export const company = {
  name: "Wxit",
  fullName: "Wxit Consultant Services Pvt Ltd",
  tagline: "Scale your team. Ship AI. Build faster.",
  email: "info@wxites.com",
  phone: "(+91) 8527707674",
  phoneHref: "tel:+918527707674",
  whatsapp: "https://wa.me/918527707674",
  address: "3A-35 NIT Faridabad, 121001, (Delhi NCR), Haryana, India",
  yearsExperience: 10,
  projectsCompleted: "100+",
};

export const contactPage = {
  title: "Contact Us",
  subtitle: "We take care of your IT, so you can focus on your business.",
  description:
    "Get a free consultancy session with our experts. Share your requirements for IT staff augmentation, AI & LLM solutions, or development services — we'll respond within 24 hours.",
  formServices: [
    "IT Staff Augmentation",
    "AI & LLM Solutions",
    "Web Application Development",
    "Mobile App Development",
    "Custom Software Development",
    "Digital Marketing",
    "WordPress Development",
    "Other",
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
    { label: "Free Consultancy", value: "No obligation" },
    { label: "Response Time", value: "Within 24 hours" },
    { label: "Support", value: "24×7 available" },
    { label: "Experience", value: "10+ years" },
  ],
};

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
      { label: "Cyber Security", href: "/industries/cyber-security", emoji: "🛡️" },
      { label: "Healthcare", href: "/industries/healthcare", emoji: "⚕️" },
      { label: "Education", href: "/industries/education", emoji: "🏫" },
      { label: "Real Estate", href: "/industries/real-estate", emoji: "🏠" },
      { label: "Gaming", href: "/industries/gaming", emoji: "🎮" },
      { label: "Food Ordering", href: "/industries/food-ordering", emoji: "🥘" },
      { label: "Social", href: "/industries/social", emoji: "📱" },
      { label: "Media & Entertainment", href: "/industries/media", emoji: "📰" },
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
          { label: "IT Staff Augmentation", href: "/services/staff-augmentation" },
          { label: "Artificial Intelligence", href: "/services/ai" },
          { label: "AR/VR Solutions", href: "/services/ar-vr" },
          { label: "Big Data & Analytics", href: "/services/big-data" },
          { label: "Business Intelligence", href: "/services/bi" },
        ],
      },
      {
        title: "Business Support",
        emoji: "🎧",
        items: [
          { label: "Digital Marketing", href: "/services/digital-marketing" },
          { label: "Branding & Marketing", href: "/services/branding" },
          { label: "24×7 HelpDesk Services", href: "/services/helpdesk" },
          { label: "Testing Automation", href: "/services/testing" },
        ],
      },
    ],
  },
};

export const stats = [
  { value: "10+", label: "Years of experience" },
  { value: "50+", label: "Engineers on bench" },
  { value: "100+", label: "Projects delivered" },
  { value: "48hr", label: "Avg. onboarding time" },
];

export const homeServices = [
  {
    title: "IT Staff Augmentation",
    description:
      "Scale your engineering team on demand with pre-vetted developers, AI engineers, and DevOps specialists — embedded in your workflow within days, not months.",
    features: [
      "Dedicated or flexible resources",
      "Full-stack, mobile & AI talent",
      "Timezone-aligned teams",
      "No long-term lock-in",
    ],
    icon: "users",
    href: "/services/staff-augmentation",
    featured: true,
  },
  {
    title: "AI & LLM Solutions",
    description:
      "Build production-ready AI systems — custom LLM integrations, RAG pipelines, AI agents, and intelligent automation that delivers real business outcomes.",
    features: [
      "LLM integration & fine-tuning",
      "RAG & knowledge bases",
      "AI agents & copilots",
      "MCP & API orchestration",
    ],
    icon: "brain",
    href: "/services/ai",
    featured: true,
  },
  {
    title: "Development Services",
    description:
      "End-to-end product engineering — web apps, mobile platforms, and custom software built with modern stacks and shipped to production fast.",
    features: [
      "Web & mobile development",
      "Custom software & APIs",
      "Cloud-native architecture",
      "CI/CD & DevOps setup",
    ],
    icon: "code",
    href: "/services/web-apps",
    featured: true,
  },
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
    title: "SW Shopper",
    category: "Web Development",
    tech: "React, Node.js",
    color: "from-orange-400 to-amber-500",
    image: "/images/projects/sw-shopper-cover.jpg",
  },
  {
    title: "Trails Sports Events",
    category: "Web Development",
    tech: "Next.js, PostgreSQL",
    color: "from-violet-400 to-purple-500",
    image: "/images/projects/trails-sports-cover.jpg",
  },
  {
    title: "I Mobile Accessories",
    category: "E-Commerce",
    tech: "WordPress, WooCommerce",
    color: "from-emerald-400 to-teal-500",
    image: "/images/projects/i-mobile-accessories-cover.jpg",
  },
  {
    title: "Q8 Padel",
    category: "Sports Platform",
    tech: "React Native, Firebase",
    color: "from-sky-400 to-blue-500",
    image: "/images/projects/q8-padel-cover.jpg",
  },
];

export const testimonials = [
  {
    quote:
      "Wxit placed three senior React developers on our team in under a week. They integrated seamlessly and helped us ship our MVP two months ahead of schedule.",
    author: "Sarah Mitchell",
    role: "CTO, TechStart Inc.",
    metric: "2×",
    metricLabel: "faster delivery",
  },
  {
    quote:
      "Their AI team built a custom RAG pipeline over our internal docs. Our support team now resolves 40% of tickets automatically with the LLM copilot they delivered.",
    author: "Rajesh Kumar",
    role: "VP Engineering, DataFlow",
    metric: "40%",
    metricLabel: "tickets auto-resolved",
  },
  {
    quote:
      "We augmented our team with Wxit's AI engineers for a 6-month LLM integration project. The quality and communication were outstanding throughout.",
    author: "Emma Thompson",
    role: "Head of Product, HealthFirst",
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
  company: [
    { label: "About", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms and Conditions", href: "/terms" },
    { label: "Careers", href: "/careers" },
  ],
};
