export type ProjectIndustry =
  | "Dental"
  | "Realtor"
  | "Restaurant"
  | "Construction"
  | "Beauty"
  | "Medical"
  | "Local Business"
  | "E-Commerce"
  | "Manufacturing"
  | "Professional Services"
  | "Other";

export const portfolioIndustries: Array<ProjectIndustry | "All"> = [
  "All",
  "Dental",
  "Realtor",
  "Restaurant",
  "Construction",
  "Beauty",
  "Medical",
  "Local Business",
  "E-Commerce",
  "Manufacturing",
  "Professional Services",
  "Other",
];

export interface ProjectPreview {
  image: string;
  url?: string;
}

export interface Project {
  slug: string;
  name: string;
  industry: ProjectIndustry;
  services: string[];
  description: string;
  image: string;
  featured?: boolean;
  caseStudy?: boolean;
  liveUrl?: string;
  year: number;
  beforeImage?: string;
  previewA?: ProjectPreview;
  previewB?: ProjectPreview;
  summary?: string;
  challenge?: string;
  strategy?: string;
  outcome?: string;
}

export const projects: Project[] = [
  {
    slug: "friendly-dental",
    name: "Friendly Dental",
    industry: "Dental",
    services: ["Brand Identity", "Website Platform", "Marketing Collateral"],
    description: "Modern dental clinic brand and website designed to communicate trust, clarity, and professionalism.",
    image: "/projects/friendly-dental.jpg",
    featured: true,
    caseStudy: true,
    liveUrl: "https://friendlydental.ca",
    year: 2025,
    summary: "Websites for two clinics with one owner: Friendly Dental Centre in Richmond and Little Mountain Dental in Vancouver.",
    challenge: "The clinic looked modern in person and years older online. On a phone, it was hard to find where to book.",
    strategy: "A booking button that stays on screen, implant pages in English and Chinese, and answers to common questions before patients call.",
    outcome: "Each clinic has its own look, its own online booking, and pages its patients can read in their own language.",
  },
  {
    slug: "tsai-orthodontics",
    name: "Tsai Orthodontics",
    industry: "Dental",
    services: ["Website Platform", "SEO"],
    description: "Bilingual website and search program for a specialist orthodontic practice in Vancouver.",
    image: "/images/hero/tsai-orthodontics-vancouver-website-design.webp",
    caseStudy: true,
    liveUrl: "https://tsaiorthodontics.ca",
    year: 2026,
    summary: "A bilingual website and search program for a specialist orthodontic practice on Main Street, Vancouver.",
    challenge: "The Chinese site shared one address with the English one, so patients searching in Chinese could not find it.",
    strategy: "18 pages in each language with their own addresses, a page for every treatment, and monthly work on Google and AI search.",
    outcome: "Clicks from Google went from 96 in October to 147 in December 2026.",
  },
  {
    slug: "eric-kim-realty",
    name: "Eric Kim Realty",
    industry: "Realtor",
    services: ["Website Platform", "Automation"],
    description: "English and Korean realtor website with MLS listings that update on their own.",
    image: "/images/case-studies/eric-kim-realty-vancouver-realtor-website.webp",
    caseStudy: true,
    liveUrl: "https://erickimrealty.com",
    year: 2026,
    summary: "An English and Korean website for a Greater Vancouver realtor, connected to his MLS listings.",
    challenge: "Every listing had to be typed again for the website, and Korean-speaking families needed it in their own language.",
    strategy: "A site connected to CREA's official listing feed, with every page in English and Korean.",
    outcome: "New listings appear on the website without Eric entering them a second time.",
  },
  {
    slug: "secret-builders-society",
    name: "Secret Builders Society",
    industry: "E-Commerce",
    services: ["Brand Identity", "Website Platform", "Automation"],
    description: "Brand, Shopify store and NightClerk automation for a Vancouver Gundam and toy shop.",
    image: "/images/case-studies/secret-builders-society-gundam-online-store-vancouver.webp",
    caseStudy: true,
    liveUrl: "https://secretbuilderssociety.ca",
    year: 2026,
    summary: "A brand, an online store and the automation behind it, for a Gundam and toy shop in Vancouver.",
    challenge: "A small shop with a few shelves, and a supplier catalogue with thousands of products that change every day.",
    strategy: "A store sorted the way collectors shop, with NightClerk adding products, setting prices and updating stock.",
    outcome: "In December 2026 NightClerk checked the store 120 times and created 1,029 new products.",
  },
  {
    slug: "unity-tattoo",
    name: "Unity Tattoo",
    industry: "Local Business",
    services: ["Website Platform", "Online Booking", "SEO"],
    description: "Website, booking and digital consent form for a nine-artist tattoo shop in Vancouver.",
    image: "/images/case-studies/unity-tattoo-shop-website-vancouver.webp",
    caseStudy: true,
    liveUrl: "https://unity-tattoo.com",
    year: 2026,
    summary: "A website that gives nine tattoo artists their own space and one simple way to book.",
    challenge: "Nine artists with nine different styles, and a lot of questions to answer before a booking.",
    strategy: "Put every artist on the home page, then collect the details artists need in a short phone-friendly form.",
    outcome: "Each artist has a portfolio page, and booking requests and consent forms are completed online.",
  },
  {
    slug: "live-at-headwater",
    name: "Live at Headwater",
    industry: "Realtor",
    services: ["Brand Identity", "Website Platform", "Marketing Collateral"],
    description: "Brand identity and digital platform for a modern residential development.",
    image: "/projects/live-at-headwater.jpg",
    featured: true,
    caseStudy: true,
    liveUrl: "https://liveatheadwater.ca",
    year: 2025,
    summary: "A premium pre-sales website designed to turn development interest into qualified buyer inquiries.",
    challenge: "The project needed to sell an unfinished lifestyle and capture demand before visitors could physically experience the property.",
    strategy: "We built an editorial narrative around location, aspiration, and floor-plan discovery, with lead capture woven into the journey.",
    outcome: "The new site gave the sales team a sharper digital story and a stronger platform for early-stage buyer conversion.",
  },
  {
    slug: "btn-real-estate",
    name: "BTN Real Estate",
    industry: "Professional Services",
    services: ["Brand Identity", "Website Platform"],
    description: "Brand and website platform created for a real estate development advisory firm.",
    image: "/projects/btn-real-estate.jpg",
    featured: true,
    caseStudy: true,
    liveUrl: "https://btnpro.ca",
    year: 2026,
    summary: "A sharper advisory website built to position BTN as a credible strategic partner rather than another generic real estate firm.",
    challenge: "The old site undersold expertise and gave potential clients little reason to trust BTN with high-value development decisions.",
    strategy: "We used tighter messaging, restrained visual design, and clearer service pathways to emphasize authority and consultation quality.",
    outcome: "BTN now has a more premium digital presence that supports higher-trust introductions and sales conversations.",
  },
  {
    slug: "nuera-nutra",
    name: "NuEra Nutra",
    industry: "Manufacturing",
    services: ["Website Platform"],
    description: "Website designed for a GMP-certified supplement manufacturer in Richmond, BC.",
    image: "/projects/nuera-nutra.jpg",
    featured: true,
    caseStudy: true,
    liveUrl: "https://nueranutra.com",
    year: 2026,
    summary: "A manufacturing website built to show brand owners how quality is controlled, then lead them to a quote request.",
    challenge: "Most supplement manufacturers claim the same licences, so the site had to show what NuEra does beyond the baseline without overwhelming brand owners.",
    strategy: "We compare the baseline with NuEra's own standard point by point, use real production photography, and keep two clear next steps: start a new product or request an assessment.",
    outcome: "Brand owners can see how NuEra tests, documents and produces before they make contact, and reach the right enquiry from any section.",
  },
  {
    slug: "vita-environmental",
    name: "Vita Environmental",
    industry: "Construction",
    services: ["Website Platform"],
    description: "Professional website for an environmental construction services company.",
    image: "/projects/vita-environmental.jpg",
    liveUrl: "https://vitaenv.com",
    year: 2025,
    summary: "A service-led website that makes a technical construction offering easier to understand for commercial decision-makers.",
    challenge: "Vita needed to feel established and easy to assess, without relying on dense language or generic contractor design patterns.",
    strategy: "We restructured the content around capability, proof, and trust signals while keeping the visual system clean and direct.",
    outcome: "The result is a more credible lead-generation platform for a specialized construction business.",
  },
  {
    slug: "spa-alita",
    name: "Spa Alita",
    industry: "Beauty",
    services: ["Website Platform"],
    description: "Elegant website for a premium spa and wellness brand.",
    image: "/projects/spa-alita.jpg",
    liveUrl: "https://spaalita.ca",
    year: 2025,
    summary: "A softer luxury website that balances calm atmosphere with practical booking clarity.",
    challenge: "The brand needed to feel premium without losing ease-of-use for mobile visitors exploring treatments and making appointments.",
    strategy: "We focused on elegant pacing, service grouping, and a more polished visual rhythm that supports trust and relaxation.",
    outcome: "The website now presents the spa as a higher-value experience with a cleaner path to booking.",
  },
  {
    slug: "presotea",
    name: "PresoTea",
    industry: "Restaurant",
    services: ["Website Platform", "Marketing Collateral"],
    description: "Website and marketing materials for a popular bubble tea franchise.",
    image: "/projects/presotea.jpg",
    liveUrl: "https://presoteabc.ca/",
    year: 2024,
    summary: "A brighter franchise website built to support menu discovery, brand consistency, and franchise-wide trust.",
    challenge: "The business needed a more organized digital presence that could support customer browsing and brand perception across locations.",
    strategy: "We clarified menu presentation, tightened the brand language, and created a cleaner consumer-facing browsing experience.",
    outcome: "The new site feels more coherent and easier to use for both customers and franchise marketing.",
  },
  {
    slug: "hsin-hsin-art-framing",
    name: "Hsin Hsin Art & Framing",
    industry: "Local Business",
    services: ["Brand Identity", "Website Platform", "Marketing Collateral"],
    description: "Brand identity and website for a premium art and custom framing studio.",
    image: "/projects/hsin-hsin-art-framing.jpg",
    liveUrl: "https://hsinhsin.ca/",
    year: 2024,
    summary: "A refined local business website that showcases craftsmanship while keeping the brand approachable and service-oriented.",
    challenge: "The studio needed to communicate bespoke quality online without becoming visually cluttered or overly boutique.",
    strategy: "We paired a cleaner showcase structure with more disciplined typography and service storytelling.",
    outcome: "The site now feels more premium, more trustworthy, and easier for new clients to explore.",
  },
  {
    slug: "sonykun-design",
    name: "Sonykun Design",
    industry: "Professional Services",
    services: ["Brand Identity", "Website Platform", "Marketing Collateral"],
    description: "Brand and portfolio website for a multidisciplinary creative studio.",
    image: "/projects/sonykun-design.jpg",
    liveUrl: "https://sonykun-design.lovable.app/",
    year: 2026,
    summary: "A cleaner portfolio website built to frame creative work with stronger hierarchy and higher perceived value.",
    challenge: "The studio needed a portfolio presence that felt curated and professional, not experimental or inconsistent.",
    strategy: "We simplified project presentation, used more deliberate spacing, and created a polished browsing rhythm.",
    outcome: "The portfolio now reads as a more mature creative business and supports stronger first impressions.",
  },
  {
    slug: "kchen-construction",
    name: "K. Chen Construction Management",
    industry: "Construction",
    services: ["Brand Identity", "Website Platform", "Marketing Collateral"],
    description: "Brand identity and website for a construction management firm.",
    image: "/projects/kchen-construction.jpg",
    caseStudy: true,
    liveUrl: "https://kchencm.com/",
    year: 2026,
    summary: "A construction management brand and website designed to communicate reliability, structure, and commercial confidence.",
    challenge: "The firm needed a more established presence to match the scale and seriousness of the projects they pursue.",
    strategy: "We used clearer brand structure, stronger messaging hierarchy, and a more disciplined site architecture.",
    outcome: "The new system presents the company as more credible and easier to evaluate at a glance.",
  },
  {
    slug: "helen-lam-real-estate",
    name: "Helen Lam Real Estate",
    industry: "Realtor",
    services: ["Website Platform", "MLS IDX Integration"],
    description: "Real estate website with MLS IDX integration for property search.",
    image: "/projects/helen-lam-real-estate.jpg",
    caseStudy: true,
    liveUrl: "https://helenlam.ca/",
    year: 2025,
    summary: "A realtor website optimized for personal trust, listing discovery, and on-the-go mobile usability.",
    challenge: "The site needed to balance agent branding with practical browsing tools for active buyers and sellers.",
    strategy: "We paired stronger personal positioning with simplified property-search entry points and clearer service messaging.",
    outcome: "The experience feels more polished for clients while staying useful as a daily sales tool.",
  },
  {
    slug: "calin-club",
    name: "Calin Club",
    industry: "Other",
    services: ["Brand Identity", "Website Platform", "Marketing Collateral"],
    description: "Brand identity and website for a luxury lifestyle membership club.",
    image: "/projects/calin-club.jpg",
    liveUrl: "http://calinclub.ca/",
    year: 2024,
    summary: "A brand-led membership website built to feel more exclusive, elevated, and conversion-ready.",
    challenge: "The brand needed to signal premium membership value quickly without depending on overly flashy design gimmicks.",
    strategy: "We centered the experience on lifestyle positioning, cleaner storytelling, and more deliberate call-to-action flow.",
    outcome: "The finished site supports a more aspirational brand perception and better sign-up intent.",
  },
];
