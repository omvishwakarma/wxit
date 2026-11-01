import { digitalMarketingServices } from "@/data/digital-marketing";

export type ServiceDetail = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  technologies: string[];
  process: { step: string; description: string }[];
  relatedIndustries: { label: string; href: string }[];
};

const engineeringServices: ServiceDetail[] = [
  {
    slug: "staff-augmentation",
    title: "IT Staff Augmentation",
    description:
      "Scale your engineering team on demand with pre-vetted developers, AI engineers, and DevOps specialists — embedded in your workflow within 48 hours.",
    longDescription:
      "Hiring takes months. Projects can't wait. Wxit's staff augmentation model gives you dedicated engineers who integrate into your Slack, standups, and sprint cycles — working as a true extension of your team. Scale up for a launch, add AI expertise for a sprint, or scale down when priorities shift.",
    features: [
      "Full-stack, mobile & AI engineers",
      "Flexible monthly contracts",
      "Timezone-aligned teams (IST, GMT, EST)",
      "Seamless tool & process integration",
      "Scale up or down on demand",
      "No recruitment overhead",
    ],
    technologies: ["React", "Node.js", "Python", "Flutter", "AWS", "OpenAI", "LangChain"],
    process: [
      { step: "Share requirements", description: "Tell us skills, seniority, and timeline. We match candidates within 48 hours." },
      { step: "Interview & select", description: "Review profiles and conduct interviews with your team." },
      { step: "Onboard & integrate", description: "Engineers join your tools, standups, and sprint cycles." },
      { step: "Scale flexibly", description: "Add or reduce team size as your project needs change." },
    ],
    relatedIndustries: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Education", href: "/industries/education" },
      { label: "Cyber Security", href: "/industries/cyber-security" },
    ],
  },
  {
    slug: "ai",
    title: "AI & LLM Solutions",
    description:
      "Production-ready AI systems — LLM integrations, RAG pipelines, AI agents, and intelligent automation that delivers measurable business outcomes.",
    longDescription:
      "AI is only valuable when it ships to production. Wxit builds LLM integrations, RAG knowledge bases, autonomous agents, and AI copilots that solve real business problems — from auto-resolving support tickets to scoring leads and processing documents.",
    features: [
      "LLM integration (GPT-4, Claude, Gemini)",
      "RAG & knowledge base systems",
      "AI agents & copilots",
      "Fine-tuning & custom models",
      "MCP & API orchestration",
      "AI strategy & consulting",
    ],
    technologies: ["OpenAI", "Anthropic", "LangChain", "Pinecone", "Python", "Node.js"],
    process: [
      { step: "Discover use cases", description: "Identify high-ROI AI opportunities aligned with your business goals." },
      { step: "Build PoC", description: "Rapid proof-of-concept to validate accuracy and business impact." },
      { step: "Production deploy", description: "Secure, governed deployment with monitoring and guardrails." },
      { step: "Iterate & scale", description: "Continuous improvement based on real-world usage data." },
    ],
    relatedIndustries: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Cyber Security", href: "/industries/cyber-security" },
      { label: "Education", href: "/industries/education" },
    ],
  },
  {
    slug: "web-apps",
    title: "Web Application Development",
    description:
      "Scalable, responsive web applications using React, Next.js, and Node.js — from MVPs to enterprise platforms.",
    longDescription:
      "All of us at Wxites aim at giving perfect web development services with speedy product-to-market delivery. We build full-stack web applications that are fast, secure, and scalable — from SaaS platforms and e-commerce stores to internal tools and customer portals.",
    features: [
      "Full-stack development",
      "Responsive web design",
      "API development & integration",
      "Cloud deployment (AWS, Azure, GCP)",
      "Performance optimization",
      "SEO-ready architecture",
    ],
    technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "MongoDB", "AWS"],
    process: [
      { step: "Discovery", description: "Understand requirements, users, and technical constraints." },
      { step: "Design & prototype", description: "UI/UX wireframes and interactive prototypes for validation." },
      { step: "Agile development", description: "Two-week sprints with demos and continuous feedback." },
      { step: "Launch & support", description: "Deployment, monitoring, and ongoing maintenance." },
    ],
    relatedIndustries: [
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Education", href: "/industries/education" },
    ],
  },
  {
    slug: "mobile-apps",
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications for iOS and Android — feature-rich, user-friendly apps that drive engagement.",
    longDescription:
      "Our mobile app development services offer modern, feature-rich and cost-effective solutions for Android, iOS, and cross-platform applications. We build excellent wearable solutions and apps that users love — from consumer products to enterprise mobility.",
    features: [
      "iOS & Android native development",
      "Cross-platform (React Native, Flutter)",
      "UI/UX design excellence",
      "App store submission & ASO",
      "Push notifications & analytics",
      "Offline-first capabilities",
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
    process: [
      { step: "Strategy", description: "Define platform, features, and MVP scope." },
      { step: "Design", description: "Mobile-first UI/UX with platform-specific patterns." },
      { step: "Development", description: "Iterative builds with TestFlight and Play Store beta." },
      { step: "Launch", description: "Store submission, ASO, and post-launch analytics." },
    ],
    relatedIndustries: [
      { label: "Gaming", href: "/industries/gaming" },
      { label: "Food Ordering", href: "/industries/food-ordering" },
      { label: "Social", href: "/industries/social" },
    ],
  },
  {
    slug: "android",
    title: "Android Development",
    description:
      "Cutting-edge Android applications with modern design, reliable performance, and all the features your users need.",
    longDescription:
      "Wxites uses Android application development services to enable you to build solutions that boast cutting-edge design, trustworthy architecture, and all the cool features users expect. We develop with Kotlin and Java following Material Design guidelines.",
    features: ["Kotlin & Java development", "Material Design UI", "Google Play deployment", "Performance tuning", "Offline sync", "Wear OS support"],
    technologies: ["Kotlin", "Java", "Jetpack Compose", "Firebase", "Room DB"],
    process: [
      { step: "Requirements", description: "Define features, device targets, and Android version support." },
      { step: "UI/UX", description: "Material Design-compliant interfaces and user flows." },
      { step: "Development", description: "Kotlin-first development with automated testing." },
      { step: "Release", description: "Play Store optimization and staged rollouts." },
    ],
    relatedIndustries: [
      { label: "Food Ordering", href: "/industries/food-ordering" },
      { label: "Gaming", href: "/industries/gaming" },
    ],
  },
  {
    slug: "ios",
    title: "iPhone App Development",
    description:
      "Premium iOS applications built with Swift and SwiftUI, optimized for the Apple ecosystem.",
    longDescription:
      "We build iPhone applications that feel native to the Apple ecosystem — fast, beautiful, and reliable. From consumer apps to enterprise tools, our iOS team delivers App Store-ready products with exceptional user experience.",
    features: ["Swift & SwiftUI", "Apple HIG compliance", "App Store optimization", "iCloud integration", "Apple Watch support", "TestFlight beta distribution"],
    technologies: ["Swift", "SwiftUI", "Core Data", "CloudKit", "Xcode"],
    process: [
      { step: "Planning", description: "Feature scope, Apple ecosystem integration, and App Store strategy." },
      { step: "Design", description: "Human Interface Guidelines-compliant UI/UX." },
      { step: "Build", description: "Swift development with XCTest coverage." },
      { step: "Ship", description: "App Store review, ASO, and analytics setup." },
    ],
    relatedIndustries: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Social", href: "/industries/social" },
    ],
  },
  {
    slug: "flutter",
    title: "Flutter App Development",
    description:
      "Beautiful, natively compiled applications for mobile, web, and desktop from a single codebase.",
    longDescription:
      "Flutter lets you ship faster with one codebase for iOS, Android, and web. Wxit's Flutter team builds performant, pixel-perfect apps with custom widgets, Firebase backends, and seamless API integrations — ideal for startups and enterprises alike.",
    features: ["Single codebase for iOS & Android", "Hot reload development", "Custom widgets & animations", "Firebase & REST integration", "Web & desktop deployment", "CI/CD for mobile"],
    technologies: ["Flutter", "Dart", "Firebase", "Bloc", "Riverpod"],
    process: [
      { step: "Architecture", description: "Define state management, API layer, and platform targets." },
      { step: "UI build", description: "Custom Flutter widgets matching your brand." },
      { step: "Integration", description: "Backend APIs, payments, and push notifications." },
      { step: "Deploy", description: "Dual-store release with automated pipelines." },
    ],
    relatedIndustries: [
      { label: "Food Ordering", href: "/industries/food-ordering" },
      { label: "Education", href: "/industries/education" },
    ],
  },
  {
    slug: "hybrid",
    title: "Hybrid App Development",
    description:
      "Cost-effective cross-platform apps using React Native and Ionic — one team, two platforms, faster time to market.",
    longDescription:
      "Hybrid development balances speed and reach. We use React Native and web technologies to deliver apps that run on iOS and Android from a shared codebase — reducing cost and time to market without sacrificing user experience.",
    features: ["React Native & Ionic", "Shared codebase", "Native module bridges", "App store deployment", "OTA updates", "Third-party SDK integration"],
    technologies: ["React Native", "Ionic", "Capacitor", "TypeScript", "Firebase"],
    process: [
      { step: "Evaluate fit", description: "Assess whether hybrid is right for your use case." },
      { step: "Prototype", description: "Rapid MVP on both platforms simultaneously." },
      { step: "Develop", description: "Shared logic with platform-specific polish where needed." },
      { step: "Release", description: "Coordinated iOS and Android store launches." },
    ],
    relatedIndustries: [
      { label: "Social", href: "/industries/social" },
      { label: "Real Estate", href: "/industries/real-estate" },
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    description:
      "Bespoke software, APIs, and integrations tailored to your business logic, workflows, and growth plans.",
    longDescription:
      "Off-the-shelf software rarely fits perfectly. Wxit builds custom software — internal tools, APIs, microservices, and system integrations — designed around your exact business requirements and built to scale.",
    features: ["Custom API development", "System integrations", "Legacy modernization", "Microservices architecture", "Database design", "Workflow automation"],
    technologies: ["Node.js", "Python", "Java", ".NET", "PostgreSQL", "Redis"],
    process: [
      { step: "Analyze", description: "Map existing workflows and identify automation opportunities." },
      { step: "Architect", description: "Design scalable system architecture and data models." },
      { step: "Build", description: "Agile delivery with continuous stakeholder feedback." },
      { step: "Maintain", description: "Ongoing support, monitoring, and feature evolution." },
    ],
    relatedIndustries: [
      { label: "Cyber Security", href: "/industries/cyber-security" },
      { label: "Healthcare", href: "/industries/healthcare" },
    ],
  },
  {
    slug: "wordpress",
    title: "WordPress Development",
    description:
      "Custom WordPress themes, plugins, and WooCommerce stores with expert PHP development and performance optimization.",
    longDescription:
      "We join inventiveness and creative ability to render complete user-friendly web solutions. Our expert PHP programmers handle WordPress theme development, plugin creation, WooCommerce stores, and performance optimization.",
    features: ["Custom themes & plugins", "WooCommerce integration", "Performance optimization", "Security hardening", "SEO setup", "Migration & maintenance"],
    technologies: ["WordPress", "WooCommerce", "PHP", "MySQL", "Elementor"],
    process: [
      { step: "Plan", description: "Define site structure, plugins, and e-commerce requirements." },
      { step: "Design", description: "Custom theme design aligned with your brand." },
      { step: "Develop", description: "Theme/plugin development with staging environment." },
      { step: "Optimize", description: "Speed, security, and SEO before go-live." },
    ],
    relatedIndustries: [
      { label: "Food Ordering", href: "/industries/food-ordering" },
      { label: "Social", href: "/industries/social" },
    ],
  },
  {
    slug: "web-portals",
    title: "Web Portal Development",
    description:
      "Enterprise web portals with role-based access, dashboards, and multi-tenant architecture for B2B and internal use.",
    longDescription:
      "Web portals centralize access to services, data, and workflows. Wxit builds customer portals, partner dashboards, employee intranets, and B2B platforms with secure authentication, role-based permissions, and rich reporting.",
    features: ["Role-based access control", "Multi-tenant architecture", "Dashboard & reporting", "Document management", "SSO integration", "API-first design"],
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Auth0"],
    process: [
      { step: "Define users", description: "Map roles, permissions, and user journeys." },
      { step: "Design UX", description: "Dashboard layouts and information architecture." },
      { step: "Develop", description: "Secure portal with admin and user interfaces." },
      { step: "Integrate", description: "Connect CRM, ERP, and third-party systems." },
    ],
    relatedIndustries: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Education", href: "/industries/education" },
    ],
  },
  {
    slug: "devops",
    title: "Cloud & DevOps",
    description:
      "AWS, Azure, and GCP infrastructure with CI/CD pipelines, container orchestration, and 24/7 monitoring.",
    longDescription:
      "Reliable infrastructure is the foundation of every great product. Wxit's DevOps team designs cloud architecture, sets up CI/CD pipelines, manages Kubernetes clusters, and implements monitoring — so your team ships with confidence.",
    features: ["Cloud architecture (AWS, Azure, GCP)", "CI/CD pipeline setup", "Kubernetes & Docker", "Infrastructure as Code", "Monitoring & alerting", "Cost optimization"],
    technologies: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Datadog"],
    process: [
      { step: "Audit", description: "Review current infrastructure and identify bottlenecks." },
      { step: "Design", description: "Cloud architecture with security and scalability in mind." },
      { step: "Implement", description: "IaC, CI/CD, and monitoring setup." },
      { step: "Operate", description: "24/7 monitoring, incident response, and optimization." },
    ],
    relatedIndustries: [
      { label: "Cyber Security", href: "/industries/cyber-security" },
      { label: "Healthcare", href: "/industries/healthcare" },
    ],
  },
  {
    slug: "helpdesk",
    title: "24×7 HelpDesk Services",
    description:
      "Always-on support for your products — monitoring, tickets, and first-response coverage across time zones.",
    longDescription:
      "WXIT helpdesk teams cover L1/L2 support, uptime checks, and ticket triage so your customers get answers while your engineers keep shipping.",
    features: [
      "24×7 ticket coverage",
      "L1 / L2 support",
      "SLA-based response",
      "Knowledge-base setup",
      "Escalation playbooks",
      "Weekly incident reports",
    ],
    technologies: ["Zendesk", "Freshdesk", "Jira", "Slack", "PagerDuty"],
    process: [
      { step: "Scope", description: "Hours, SLAs, and tools." },
      { step: "Playbooks", description: "Triage rules and escalation paths." },
      { step: "Staff", description: "Train agents on your product." },
      { step: "Improve", description: "Reduce repeat tickets every month." },
    ],
    relatedIndustries: [
      { label: "SaaS", href: "/industries" },
      { label: "Healthcare", href: "/industries/healthcare" },
    ],
  },
  {
    slug: "testing",
    title: "Testing Automation",
    description:
      "QA and test automation for web, mobile, and APIs — so releases ship with confidence.",
    longDescription:
      "We design test strategy, automate regression, and plug CI so bugs are caught before users see them.",
    features: [
      "Test strategy & coverage",
      "UI automation",
      "API & contract tests",
      "Mobile device labs",
      "CI integration",
      "Performance checks",
    ],
    technologies: ["Playwright", "Cypress", "Jest", "Appium", "k6", "GitHub Actions"],
    process: [
      { step: "Assess", description: "Risk areas and current coverage." },
      { step: "Design", description: "Suites, data, and environments." },
      { step: "Automate", description: "Stable scripts in CI." },
      { step: "Report", description: "Dashboards and flaky-test cleanup." },
    ],
    relatedIndustries: [
      { label: "FinTech", href: "/industries" },
      { label: "Healthcare", href: "/industries/healthcare" },
    ],
  },
  {
    slug: "ar-vr",
    title: "AR/VR Solutions",
    description:
      "Immersive augmented and virtual reality experiences for training, product visualization, and entertainment.",
    longDescription:
      "AR and VR transform how users interact with products and environments. Wxit builds AR product viewers, VR training simulations, and immersive experiences for real estate, education, gaming, and retail.",
    features: ["AR product visualization", "VR training simulations", "3D model integration", "WebXR experiences", "Unity & Unreal development", "Device compatibility testing"],
    technologies: ["Unity", "Unreal Engine", "WebXR", "Three.js", "ARKit", "ARCore"],
    process: [
      { step: "Concept", description: "Define use case, target devices, and interaction model." },
      { step: "Prototype", description: "Interactive demo to validate the experience." },
      { step: "Develop", description: "Full AR/VR build with performance optimization." },
      { step: "Deploy", description: "App store or web deployment with user onboarding." },
    ],
    relatedIndustries: [
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Gaming", href: "/industries/gaming" },
    ],
  },
  {
    slug: "big-data",
    title: "Big Data & Analytics",
    description:
      "Data pipelines, warehousing, and analytics platforms that turn raw data into actionable business insights.",
    longDescription:
      "Data is only valuable when it's accessible and actionable. Wxit builds ETL pipelines, data warehouses, real-time analytics dashboards, and ML-ready datasets that power smarter business decisions.",
    features: ["ETL pipeline development", "Data warehouse design", "Real-time analytics", "Dashboard & visualization", "Data lake architecture", "ML feature engineering"],
    technologies: ["Python", "Apache Spark", "Snowflake", "BigQuery", "Airflow", "Tableau"],
    process: [
      { step: "Assess data", description: "Inventory sources, quality, and business questions." },
      { step: "Architect", description: "Design pipelines, warehouse schema, and access layers." },
      { step: "Build", description: "Implement ingestion, transformation, and visualization." },
      { step: "Enable", description: "Train teams and set up self-service analytics." },
    ],
    relatedIndustries: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Education", href: "/industries/education" },
    ],
  },
  {
    slug: "bi",
    title: "Business Intelligence",
    description:
      "BI dashboards, reporting systems, and data visualization that give leadership real-time visibility into KPIs.",
    longDescription:
      "Leaders need clarity, not spreadsheets. Wxit builds BI dashboards with Power BI, Tableau, and custom React visualizations — connecting your CRM, ERP, and product data into unified reporting.",
    features: ["Custom BI dashboards", "KPI tracking & alerts", "Automated reporting", "CRM/ERP integration", "Self-service analytics", "Executive summaries"],
    technologies: ["Power BI", "Tableau", "React", "PostgreSQL", "dbt"],
    process: [
      { step: "Define KPIs", description: "Work with stakeholders to identify key metrics." },
      { step: "Connect data", description: "Integrate sources into a unified data model." },
      { step: "Visualize", description: "Build dashboards with drill-down and filtering." },
      { step: "Automate", description: "Scheduled reports and alert thresholds." },
    ],
    relatedIndustries: [
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Media & Entertainment", href: "/industries/media" },
    ],
  },
];

export const servicesContent: ServiceDetail[] = [
  ...engineeringServices,
  ...digitalMarketingServices,
];

export const servicesMap = Object.fromEntries(
  servicesContent.map((s) => [s.slug, s])
) as Record<string, ServiceDetail>;
