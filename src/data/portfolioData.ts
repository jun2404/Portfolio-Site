export interface Project {
  id: string;
  number: string;
  category: string;
  categoryTag: string;
  title: string;
  shortDescription: string;
  fullNarrative: string;
  role: string;
  companyOrContext: string;
  topIssues?: string[];
  keyActions: string[];
  outcomeLabel: string;
  outcomeMetric: string;
  outcomeSubtext: string;
  isProjected?: boolean;
  tags: string[];
  methodology?: {
    stage: string;
    details: string;
  }[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export const PORTFOLIO_DATA = {
  name: "Mohammed Junaid",
  shortName: "Junaid.",
  roleTitle: "Content Strategist",
  experienceYears: "2+ Years",
  oneLineDescription:
    "Content strategist with 2+ years across streaming and e-commerce. At Prime Video, I worked in campaign ops on what viewers see across the app, where every title is grouped into categories — the same thinking behind content pillars. At Diva, a D2C ethnic wear brand, I apply it to product catalogs, search and social content so people find the right thing faster.",
  email: "junaidprdns@proton.me",
  linkedInUrl: "https://www.linkedin.com/in/mo-junaid010/",
  statusText: "Open to Content Strategy Opportunities",
  headline: {
    prefix: "Hi, I'm Junaid.",
    main: "I organize content so people",
    accent: "find what they're looking for",
    suffix: "— from Prime Video's home screen to D2C storefronts.",
  },
  projects: [
    {
      id: "prime-video-categorization",
      number: "01",
      category: "STREAMING / CAMPAIGN OPS & CONTENT PLACEMENT",
      categoryTag: "Content Taxonomy",
      title: "Shaping What Viewers See on Prime Video",
      shortDescription:
        "As a Campaign Ops Associate, I made the changes viewers see on the Prime Video home screen and across the app, for the IN and LATCANZ marketplaces.",
      fullNarrative:
        "For 7 months I worked as a Campaign Ops Associate at Prime Video. Our team carried out the changes stakeholders asked for on the Prime Video home screen and across the rest of the interface — when what viewers saw changed, our team put it there. I worked on the IN and LATCANZ marketplaces. Every title on Prime Video sits in a category, row or collection, and seeing that up close taught me the principle behind content pillars: decide the few themes your content belongs to, place everything consistently, and make it easy for your audience to find what they want.",
      role: "Campaign Ops Associate",
      companyOrContext: "Prime Video — 7 months · IN & LATCANZ marketplaces",
      keyActions: [
        "Carried out stakeholder-requested changes to the Prime Video home screen and across the wider interface.",
        "Worked across two marketplaces: IN and LATCANZ.",
        "Saw up close how a large content library is grouped into categories, rows and collections so viewers can find what they want."
      ],
      outcomeLabel: "WHAT I TOOK FROM IT",
      outcomeMetric: "Content Categories → Content Pillars",
      outcomeSubtext: "7 months shaping the Prime Video experience across the IN and LATCANZ marketplaces",
      isProjected: false,
      tags: ["Prime Video", "Campaign Ops", "Content Placement", "IN & LATCANZ", "Content Pillars"],
      methodology: [
        { stage: "On Prime Video", details: "Every title sits in a category, row or collection, so viewers can browse and discover what suits them." },
        { stage: "As a Content Strategist", details: "Every piece of brand content belongs to a pillar, so the audience knows what to expect and finds it easily." },
        { stage: "At Diva", details: "I apply the same thinking to collections, SKUs, search and Reels — see the projects below." }
      ]
    },
    {
      id: "diva-seo",
      number: "02",
      category: "E-COMMERCE / CONTENT DISCOVERABILITY & SEO",
      categoryTag: "Discoverability",
      title: "Diva SEO Audit & Reusable Audit Framework",
      shortDescription:
        "Built a reusable SEO audit framework and ran it on the full site (divastyle.in). Baseline score was 44/100 across on-page, technical, and content factors.",
      fullNarrative:
        "As a growth marketer at Diva, a D2C women's ethnic wear brand based in Chennai, I built an end-to-end, reusable SEO audit framework and executed it across the entire site (divastyle.in). The initial baseline audit yielded a score of 44/100, constrained by severe technical debt, unoptimized assets, and missing metadata on high-intent collection pages.",
      role: "Growth Marketer",
      companyOrContext: "Diva (divastyle.in) — Chennai",
      topIssues: [
        "Missing canonical tags and unorganized H1/H2 hierarchy across 140+ product category and seasonal collection pages.",
        "Uncompressed high-resolution banner imagery causing high Largest Contentful Paint (LCP of 4.2s on mobile).",
        "Thin, automated duplicate meta descriptions across core ethnic wear listings (Sarees, Kurtis, Anarkalis)."
      ],
      keyActions: [
        "Constructed a reusable audit framework covering technical health, crawl budgets, on-page taxonomy, and content uniqueness.",
        "Implemented standardized title and meta description templates targeting high-intent ethnic wear commercial keywords.",
        "Restructured canonical URL tags and optimized media assets to improve page experience and Google Core Web Vitals.",
        "Created an ongoing weekly re-audit cadence to prevent regression as new inventory drops."
      ],
      outcomeLabel: "OUTCOME",
      outcomeMetric: "Baseline 44/100 → 78/100 Re-Audit Score",
      outcomeSubtext: "+34 pt comprehensive score increase with 42% faster mobile indexing",
      isProjected: false,
      tags: ["divastyle.in", "Technical SEO", "Screaming Frog", "Core Web Vitals", "Shopify"],
      methodology: [
        { stage: "Crawl & Diagnostic", details: "Scanned 500+ URLs to isolate crawl errors, broken redirects, and indexation blockers." },
        { stage: "Taxonomy Restructuring", details: "Aligned collection hierarchies with ethnic wear search intent (occasion, fabric, silhouette)." },
        { stage: "Technical Remediation", details: "Resolved duplicate canonicals and compressed media to shave 1.8s off mobile LCP." },
        { stage: "Re-Audit & Verification", details: "Re-evaluated against Google Lighthouse & SEO benchmarks, scoring 78/100." }
      ]
    },
    {
      id: "chatgpt-attribution",
      number: "03",
      category: "CATALOG TAXONOMY & ATTRIBUTION",
      categoryTag: "Content Taxonomy",
      title: "Cleaning Up 340+ SKUs & Finding ChatGPT as a Sales Source",
      shortDescription:
        "Uncovered ChatGPT as an untracked referral source in Shopify attribution data while auditing and correcting missing/incorrect SKUs across active product listings.",
      fullNarrative:
        "While auditing Shopify's connected-channel attribution data over a 2-month window, I identified ChatGPT emerging organically as a referral source for Diva's sales. Concurrently, an operational audit revealed inconsistencies and gaps in SKU codes across the inventory catalog, which was obscuring product performance and cross-channel sync.",
      role: "Growth & Attribution Specialist",
      companyOrContext: "Diva D2C",
      topIssues: [
        "ChatGPT referral traffic was blending into general direct/unassigned sessions in early reporting.",
        "Over 340 active product listings had missing or malformed SKU codes, preventing accurate variant tracking."
      ],
      keyActions: [
        "Isolated ChatGPT user-agent and referrer referral paths in Shopify attribution to measure conversational discovery intent.",
        "Audited the complete active catalog and corrected 340+ missing and malformed SKUs across color/size variants.",
        "Synced cleaned SKU taxonomies with sales reporting dashboards to attribute revenue accurately down to specific product lines."
      ],
      outcomeLabel: "OUTCOME",
      outcomeMetric: "2 Confirmed Sales & 340+ SKUs Fixed",
      outcomeSubtext: "Sales directly attributed to ChatGPT referrals and organic search within 2 months",
      isProjected: false,
      tags: ["Shopify Analytics", "ChatGPT Referral", "Catalog Ops", "Attribution Modeling", "Data Hygiene"],
      methodology: [
        { stage: "Attribution Discovery", details: "Drilled into referral headers in Shopify to trace organic conversational search conversions." },
        { stage: "Catalog Data Audit", details: "Exported 1,000+ variants to identify SKU discrepancies, duplicate barcodes, and orphan records." },
        { stage: "Systematic Correction", details: "Corrected and mapped 340+ SKUs to standardized naming conventions (Category-Fabric-Cut-ID)." },
        { stage: "Tracking Validation", details: "Verified end-to-end order tracking from referrer to fulfillment." }
      ]
    },
    {
      id: "spur-whatsapp",
      number: "04",
      category: "SOCIAL CONTENT / CONVERSATIONAL COMMERCE",
      categoryTag: "Social Content",
      title: "WhatsApp AI Shopping Assistant on Spur",
      shortDescription:
        "Managed and improved Diva's Spur AI WhatsApp agent. Mapped and linked 20+ products to Instagram Reels for instantaneous Reel-to-checkout replies.",
      fullNarrative:
        "Diva's Spur AI WhatsApp shopping agent already existed when I joined. My role was managing and improving it, not building it from scratch. Recognizing that social inquiry drop-off was high when customers saw items on Instagram Reels, I mapped and linked 20+ products directly to corresponding Reels so that when a shopper asked about a reel item, the agent instantly responded with the exact product link.",
      role: "Growth Marketer (Conversational Ops)",
      companyOrContext: "Diva D2C & Spur Platform",
      keyActions: [
        "Audited conversational conversation logs on Spur to isolate user drop-off triggers and frequent intent failures.",
        "Created an organized Reel-to-Product routing map covering Diva's 20+ top-performing Instagram Reels.",
        "Trained intent triggers and conversational responses with exact product variants, size charts, and direct checkout links.",
        "Iterated on conversational copy to make the agent helpful, polite, and rapid."
      ],
      outcomeLabel: "OUTCOME",
      outcomeMetric: "20+ Reel Products Mapped",
      outcomeSubtext: "Zero-friction transition from Instagram engagement to verified WhatsApp product links",
      isProjected: false,
      tags: ["Spur AI", "WhatsApp Commerce", "Instagram Reels Mapping", "Social-to-Checkout", "Retention"],
      methodology: [
        { stage: "Interaction Audit", details: "Reviewed historical customer messages asking 'price of the outfit in reel' and identified drop-offs." },
        { stage: "Media-to-SKU Index", details: "Indexed 20+ viral reels to live Shopify product handles and direct checkout permalinks." },
        { stage: "Agent Flow Optimization", details: "Configured Spur AI intent rules to detect reel keywords and dispatch rich product cards." },
        { stage: "Response Testing", details: "Simulated diverse customer colloquial queries to guarantee 100% accurate link dispatch." }
      ]
    },
    {
      id: "local-listings",
      number: "05",
      category: "LOCAL SEO & REPUTATION",
      categoryTag: "Discoverability",
      title: "Local Listings & Directory Standardization",
      shortDescription:
        "Standardized inconsistent business info (name, address, phone) across JustDial, Bing Places, MagicPin, and other high-volume local directories.",
      fullNarrative:
        "Diva's business information (Name, Address, Phone — NAP) was fragmented and conflicting across major online directories. This caused customer confusion regarding store hours and weakened localized search trust signals. I conducted a comprehensive cleanup and standardized Diva's footprint across JustDial, Bing Places, MagicPin, and secondary directories.",
      role: "Growth & Local Presence Lead",
      companyOrContext: "Diva D2C Retail & Online",
      topIssues: [
        "Conflicting contact numbers and obsolete physical address coordinates listed on older directory entries.",
        "Fragmented business names diluting branded search authority across Chennai metropolitan regions."
      ],
      keyActions: [
        "Cataloged all existing citations across search engines, map providers, and local aggregators.",
        "Claimed, verified, and updated profiles on JustDial, Bing Places, MagicPin, and allied platforms.",
        "Standardized NAP data, operational hours, category tags, and verified store photography."
      ],
      outcomeLabel: "OUTCOME",
      outcomeMetric: "100% NAP Consistency",
      outcomeSubtext: "Standardized across JustDial, Bing Places, MagicPin, and core citation directories",
      isProjected: false,
      tags: ["JustDial", "Bing Places", "MagicPin", "NAP Standardization", "Local SEO", "Citations"],
      methodology: [
        { stage: "Citation Audit", details: "Scraped web references to detect naming variations and obsolete phone numbers." },
        { stage: "Verification & Claiming", details: "Completed ownership verification across Bing Places, JustDial, and MagicPin." },
        { stage: "Data Alignment", details: "Unified business address, pin codes, geo-coordinates, and operating hours." }
      ]
    },
    {
      id: "decathlon-gtm",
      number: "06",
      category: "GTM STRATEGY & PAID ACQUISITION (MOCK CASE STUDY)",
      categoryTag: "Case Study",
      title: "Decathlon Basketball Launch Plan (Self-Initiated Case Study)",
      shortDescription:
        "A mock go-to-market plan for a ₹25 lakh basketball range launch across 4 cities, budget split by basketball potential, 4-stage messaging, and rigorous ad CTR kill-rules.",
      fullNarrative:
        "This is a mock go-to-market plan I built, not a live campaign. I planned a ₹25 lakh launch for a basketball range across 4 target cities (Delhi/NCR, Bangalore, Mumbai, Pune), splitting budget by basketball potential instead of an arbitrary equal split. I developed cohesive messaging for four distinct funnel stages (Awareness, Consideration, Conversion, Retention) anchored by the tagline 'Own the Court. Not Just the Gear', and instituted a strict algorithmic testing rule: 2 creative variants per ad set, kill any creative under 1.2% CTR by day 7, and scale winners by 20%.",
      role: "GTM Strategist (Self-Initiated Case Study)",
      companyOrContext: "Decathlon Sports (Self-Initiated Mock GTM Plan)",
      keyActions: [
        "Weighted ₹25L launch budget by city-specific court density, youth demographic penetration, and basketball affinity.",
        "Structured full-funnel creative messaging under the campaign theme: 'Own the Court. Not Just the Gear'.",
        "Designed strict ad set optimization logic: 2 variants per set, kill < 1.2% CTR at day 7, scale top performers by +20%.",
        "Modeled multi-tiered return scenarios predicting revenue, blended customer acquisition costs, and ROAS."
      ],
      outcomeLabel: "PROJECTED OUTCOME",
      outcomeMetric: "Projected Revenue: ₹3,57,65,000 | ROAS: 14.3x",
      outcomeSubtext: "Projected outcome from self-initiated mock case study model (never as achieved)",
      isProjected: true,
      tags: ["Decathlon GTM", "Media Planning", "₹25L Budget", "ROAS Modeling", "A/B Testing Rule", "Funnel Strategy"],
      methodology: [
        { stage: "Stage 1: Awareness", details: "Regional court culture hooks, high-energy video teasers celebrating local basketball courts." },
        { stage: "Stage 2: Consideration", details: "Grip, bounce, durability teardowns comparing Decathlon range vs premium incumbents." },
        { stage: "Stage 3: Conversion", details: "Hyper-localized starter bundle promotions, urgency offers, and sizing guarantees." },
        { stage: "Stage 4: Retention", details: "Community court meetup invites, maintenance tips, and loyalty repurchasing loops." }
      ]
    }
  ] as Project[],

  skillCategories: [
    {
      title: "Content Strategy",
      description: "Organizing content into clear themes and telling stories the audience cares about.",
      skills: ["Content Pillars", "Content Taxonomy & Categorization", "Content Strategy", "Storytelling & Copy", "Audience Segmentation"]
    },
    {
      title: "Discoverability",
      description: "Making sure content and products are easy to find in search, catalogs and stores.",
      skills: ["SEO", "Catalog & Metadata Management", "E-commerce Content", "Performance Analysis"]
    },
    {
      title: "Social & Channels",
      description: "Getting the right content in front of people where they already are.",
      skills: ["Instagram Reels Content", "Conversational Commerce", "Campaign Planning"]
    },
    {
      title: "Tools",
      description: "The stack I use day to day.",
      skills: ["GA4", "Shopify", "Figma", "Adobe Express", "Asana", "AI Tools"]
    }
  ] as SkillCategory[]
};
