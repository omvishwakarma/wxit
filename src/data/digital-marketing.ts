export type MarketingService = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  technologies: string[];
  process: { step: string; description: string }[];
  relatedIndustries: { label: string; href: string }[];
  icon: string;
};

export const digitalMarketingServices: MarketingService[] = [
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    icon: "megaphone",
    description:
      "Full-funnel digital marketing — SEO, paid ads, social, content, and analytics that turn traffic into qualified leads.",
    longDescription:
      "WXIT runs result-driven digital marketing for startups and enterprises. We combine SEO, SEM, social, content, email, and conversion optimization into one growth system — with weekly reporting and clear ROI.",
    features: [
      "SEO & SEM under one team",
      "Social media + paid social",
      "Content and email campaigns",
      "Landing page CRO",
      "Analytics dashboards",
      "Lead nurturing workflows",
    ],
    technologies: ["Google Ads", "Meta Ads", "GA4", "SEMrush", "HubSpot", "Search Console"],
    process: [
      { step: "Audit", description: "Review channels, competitors, and conversion leaks." },
      { step: "Strategy", description: "Channel mix, budget, and KPI targets." },
      { step: "Execute", description: "Launch campaigns with A/B tests." },
      { step: "Scale", description: "Double down on winners and report monthly." },
    ],
    relatedIndustries: [
      { label: "Ecommerce", href: "/industries" },
      { label: "SaaS", href: "/industries" },
    ],
  },
  {
    slug: "seo",
    title: "Search Engine Optimization",
    icon: "search",
    description:
      "Technical SEO, content SEO, and local SEO so your pages rank for the keywords that bring buyers.",
    longDescription:
      "We fix crawl issues, rebuild information architecture, and publish intent-matched content. The goal is durable organic traffic — not vanity rankings.",
    features: [
      "Technical SEO audits",
      "On-page & schema markup",
      "Keyword & content clusters",
      "Local SEO & GBP",
      "Core Web Vitals",
      "Link acquisition strategy",
    ],
    technologies: ["Search Console", "Ahrefs", "SEMrush", "Screaming Frog", "GA4"],
    process: [
      { step: "Audit", description: "Crawl, index, and competitor gap analysis." },
      { step: "Fix", description: "Technical issues, IA, and on-page templates." },
      { step: "Publish", description: "Content clusters mapped to buyer intent." },
      { step: "Measure", description: "Rank, traffic, and conversion tracking." },
    ],
    relatedIndustries: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Real Estate", href: "/industries/real-estate" },
    ],
  },
  {
    slug: "sem",
    title: "SEM & Paid Ads",
    icon: "target",
    description:
      "Google Ads, Meta Ads, and remarketing that capture high-intent demand and keep cost per lead under control.",
    longDescription:
      "Paid media should pay for itself. We build search, shopping, and paid-social campaigns with tight conversion tracking, creative testing, and weekly budget control.",
    features: [
      "Google Search & Shopping",
      "Meta / Instagram ads",
      "YouTube & remarketing",
      "Landing page tests",
      "Conversion API setup",
      "ROAS reporting",
    ],
    technologies: ["Google Ads", "Meta Ads", "GA4", "GTM", "Looker Studio"],
    process: [
      { step: "Track", description: "Pixels, CAPI, and conversion events." },
      { step: "Build", description: "Campaigns, audiences, and creatives." },
      { step: "Test", description: "Copy, offers, and landing pages." },
      { step: "Optimize", description: "Cut waste and scale winners." },
    ],
    relatedIndustries: [
      { label: "Ecommerce", href: "/industries" },
      { label: "Education", href: "/industries/education" },
    ],
  },
  {
    slug: "social-media",
    title: "Social Media Marketing",
    icon: "share",
    description:
      "Organic + paid social on Instagram, LinkedIn, Facebook, and YouTube that builds brand and pipeline.",
    longDescription:
      "We plan content calendars, community management, and paid amplification so social is a growth channel — not just a posting schedule.",
    features: [
      "Content calendars",
      "LinkedIn thought leadership",
      "Instagram & Reels",
      "Community management",
      "Influencer collabs",
      "Social listening",
    ],
    technologies: ["Meta Business", "LinkedIn Ads", "Buffer", "Canva", "Later"],
    process: [
      { step: "Position", description: "Voice, pillars, and audience mapping." },
      { step: "Create", description: "Monthly content + asset production." },
      { step: "Engage", description: "Replies, DMs, and community." },
      { step: "Amplify", description: "Boost proven posts with ads." },
    ],
    relatedIndustries: [
      { label: "Social", href: "/industries/social" },
      { label: "Media", href: "/industries/media" },
    ],
  },
  {
    slug: "content-marketing",
    title: "Content Marketing",
    icon: "file",
    description:
      "Blogs, landing pages, case studies, and lead magnets written to rank and convert — not just fill a calendar.",
    longDescription:
      "Content is how buyers research you. We produce SEO articles, comparison pages, and downloadable assets that feed sales and AI search.",
    features: [
      "SEO blog clusters",
      "Service landing pages",
      "Case studies & whitepapers",
      "Thought-leadership",
      "Content ops & briefs",
      "Distribution plans",
    ],
    technologies: ["WordPress", "Notion", "Surfer", "GA4", "HubSpot"],
    process: [
      { step: "Map", description: "Topics by funnel stage and keyword." },
      { step: "Brief", description: "SEO + conversion briefs for writers." },
      { step: "Publish", description: "Edit, design, and ship on schedule." },
      { step: "Repurpose", description: "Turn posts into social and email." },
    ],
    relatedIndustries: [
      { label: "SaaS", href: "/industries" },
      { label: "Education", href: "/industries/education" },
    ],
  },
  {
    slug: "email-marketing",
    title: "Email Marketing",
    icon: "mail",
    description:
      "Lifecycle email and WhatsApp journeys — welcome, nurture, abandoned cart, and win-back sequences.",
    longDescription:
      "Owned channels convert cheaper than ads. We build segmented automations, newsletters, and CRM-triggered campaigns with clean lists and measurable lift.",
    features: [
      "Welcome & nurture flows",
      "Abandoned cart / lead recovery",
      "Newsletter strategy",
      "List hygiene",
      "A/B subject tests",
      "CRM sync",
    ],
    technologies: ["HubSpot", "Mailchimp", "Klaviyo", "Brevo", "WhatsApp Business"],
    process: [
      { step: "Audit", description: "List quality, deliverability, and gaps." },
      { step: "Segment", description: "Audiences by intent and lifecycle." },
      { step: "Automate", description: "Flows + templates in your ESP." },
      { step: "Improve", description: "Iterate on open, click, and reply rates." },
    ],
    relatedIndustries: [
      { label: "Ecommerce", href: "/industries" },
      { label: "SaaS", href: "/industries" },
    ],
  },
  {
    slug: "branding",
    title: "Branding & Marketing",
    icon: "sparkles",
    description:
      "Brand identity, messaging, and campaign creative so every channel looks and sounds like one company.",
    longDescription:
      "We define positioning, visual identity, and campaign systems — logos, guidelines, landing creative, and launch kits that sales and ads can reuse.",
    features: [
      "Positioning & messaging",
      "Visual identity",
      "Brand guidelines",
      "Campaign creative",
      "Website copy",
      "Launch kits",
    ],
    technologies: ["Figma", "Adobe CC", "Webflow", "Canva"],
    process: [
      { step: "Discover", description: "Audience, competitors, and voice." },
      { step: "Define", description: "Positioning, palette, and type." },
      { step: "Design", description: "Identity and campaign assets." },
      { step: "Roll out", description: "Guidelines + first live campaigns." },
    ],
    relatedIndustries: [
      { label: "Retail", href: "/industries" },
      { label: "Social", href: "/industries/social" },
    ],
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    icon: "chart",
    description:
      "ROI-first acquisition across search, social, and affiliates — optimized to CPA, ROAS, and pipeline.",
    longDescription:
      "Performance marketing is how we treat spend as an investment. We instrument tracking, test offers, and scale only what hits your cost-per-lead or ROAS target.",
    features: [
      "Multi-channel acquisition",
      "Offer & creative testing",
      "Attribution setup",
      "Affiliate programs",
      "Budget pacing",
      "Weekly ROAS reviews",
    ],
    technologies: ["Google Ads", "Meta Ads", "LinkedIn Ads", "Triple Whale", "GA4"],
    process: [
      { step: "Instrument", description: "Events, CAPI, and CRM attribution." },
      { step: "Launch", description: "Search + social + retargeting mix." },
      { step: "Test", description: "Creative and offer experiments." },
      { step: "Scale", description: "Shift budget to profitable cohorts." },
    ],
    relatedIndustries: [
      { label: "Ecommerce", href: "/industries" },
      { label: "FinTech", href: "/industries" },
    ],
  },
  {
    slug: "analytics-cro",
    title: "Analytics & CRO",
    icon: "activity",
    description:
      "GA4, GTM, heatmaps, and landing-page experiments that raise conversion without buying more traffic.",
    longDescription:
      "More traffic is wasted if the page leaks. We set up measurement, find drop-offs, and run CRO tests on forms, pricing, and landing pages.",
    features: [
      "GA4 + GTM setup",
      "Event taxonomy",
      "Heatmaps & session replay",
      "Landing page tests",
      "Form optimization",
      "Looker dashboards",
    ],
    technologies: ["GA4", "GTM", "Microsoft Clarity", "Hotjar", "Looker Studio", "Optimizely"],
    process: [
      { step: "Measure", description: "Clean events and conversion paths." },
      { step: "Find leaks", description: "Funnels, heatmaps, and form drop-off." },
      { step: "Hypothesize", description: "Prioritized CRO backlog." },
      { step: "Test", description: "Ship experiments and keep winners." },
    ],
    relatedIndustries: [
      { label: "SaaS", href: "/industries" },
      { label: "Ecommerce", href: "/industries" },
    ],
  },
  {
    slug: "video-marketing",
    title: "Video Marketing",
    icon: "video",
    description:
      "Product videos, Reels, YouTube ads, and explainers that explain your offer in seconds.",
    longDescription:
      "Video is how buyers decide fast. We script, shoot or generate, and distribute short-form and YouTube assets tied to campaigns.",
    features: [
      "Product explainers",
      "Reels / Shorts",
      "YouTube ads",
      "Testimonial edits",
      "Thumbnail & titles",
      "Paid amplification",
    ],
    technologies: ["YouTube Ads", "CapCut", "Premiere", "Descript", "Canva"],
    process: [
      { step: "Script", description: "Hooks and offers per platform." },
      { step: "Produce", description: "Shoot, stock, or AI-assisted edit." },
      { step: "Publish", description: "Organic + paid distribution." },
      { step: "Iterate", description: "Keep formats that retain viewers." },
    ],
    relatedIndustries: [
      { label: "Media", href: "/industries/media" },
      { label: "Education", href: "/industries/education" },
    ],
  },
  {
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    icon: "users",
    description:
      "Creator partnerships and affiliate influencers that put your product in front of trusted audiences.",
    longDescription:
      "We find creators who match your buyer, negotiate briefs, and track codes/UTMs so influencer spend is measurable — not a vanity post.",
    features: [
      "Creator sourcing",
      "Briefs & contracts",
      "Affiliate codes",
      "Whitelisting ads",
      "Content rights",
      "ROI tracking",
    ],
    technologies: ["Aspire", "Grin", "Meta Ads", "GA4", "Shopify"],
    process: [
      { step: "Find", description: "Creators by niche and audience quality." },
      { step: "Brief", description: "Offer, talking points, and legal." },
      { step: "Launch", description: "Posts + paid amplification." },
      { step: "Report", description: "Sales, codes, and content reuse." },
    ],
    relatedIndustries: [
      { label: "Retail", href: "/industries" },
      { label: "Social", href: "/industries/social" },
    ],
  },
  {
    slug: "local-seo",
    title: "Local SEO",
    icon: "map",
    description:
      "Google Business Profile, citations, and location pages that win “near me” searches for multi-city businesses.",
    longDescription:
      "If customers search locally, we make you the obvious pick — maps pack, reviews, and city pages that convert calls and direction requests.",
    features: [
      "GBP optimization",
      "Citation cleanup",
      "Review strategy",
      "Location landing pages",
      "Local schema",
      "Map pack tracking",
    ],
    technologies: ["Google Business Profile", "BrightLocal", "Search Console", "GA4"],
    process: [
      { step: "Audit listings", description: "NAP consistency and GBP health." },
      { step: "Optimize", description: "Categories, photos, and posts." },
      { step: "Build pages", description: "City / service landing pages." },
      { step: "Win reviews", description: "Ask-flows and response playbooks." },
    ],
    relatedIndustries: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Real Estate", href: "/industries/real-estate" },
    ],
  },
];
