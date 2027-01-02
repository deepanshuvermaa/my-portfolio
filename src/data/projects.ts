export type Status = "Live" | "Beta" | "In progress" | "Open source";
export type Tier = "spotlight" | "featured" | "product" | "lab";

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  name: string;
  /** Short category line shown above the title. */
  kicker: string;
  aka?: string;
  description: string;
  period?: string;
  role?: string;
  liveUrl?: string;
  githubUrl?: string;
  tech: string[];
  status: Status;
  tier: Tier;
  /** Square app icon, used in the dock and spotlight cards. */
  icon?: string;
  /** One-line pitch and headline figure for spotlight cards. */
  tagline?: string;
  badge?: string;
  /** First image is the cover. Empty means "screenshot coming soon". */
  images: string[];
  metrics?: Metric[];
  /** Outside proof, such as a programme that accepted the project. Image is 700x276. */
  recognition?: { title: string; detail: string; image: string; alt: string };
  story: {
    /** Why it exists: where the idea came from. */
    origin: string;
    solution: string;
    features: string[];
    /** How it’s built: architecture and design decisions. Never failure stories. */
    engineering: string;
    future: string;
  };
  modules?: { name: string; points: string[] }[];
}

const img = (...names: string[]) => names.map((n) => `/images/work/${n}.webp`);

export const projects: Project[] = [
  {
    slug: "pursuit-of-next",
    name: "Pursuit of Next",
    kicker: "AI job-search agent",
    aka: "Formerly JobFlow",
    description:
      "An AI job-search agent that finds fresh roles, grades each against your CV, applies from your own laptop within your caps, and drafts outreach for approval.",
    period: "May 2026 – Present",
    role: "Founder & AI Engineer",
    liveUrl: "https://pursuitofnext.com",
    tech: ["Python", "FastAPI", "PostgreSQL", "Next.js", "Playwright", "Electron", "LLM Router"],
    status: "Live",
    tier: "spotlight",
    icon: "/images/icons/pursuit-of-next.png",
    tagline: "An AI agent that finds fresh roles, grades each against your CV and applies from your own laptop.",
    badge: "1,273 applications sent",
    images: img("pursuit-of-next-1", "pursuit-of-next-2"),
    metrics: [
      { value: "1,273", label: "applications sent on a real search" },
      { value: "500+", label: "autonomous applications in one week" },
      { value: "10", label: "LLM providers behind one router" },
    ],
    story: {
      origin:
        "Born out of my own job search: the same forms repeated across job boards, startup boards and company career sites. I wanted an agent that does the repetitive part from my own laptop, with my own logins, while I focus on the roles worth a real conversation.",
      solution:
        "One codebase in four parts: a FastAPI backend on Postgres that scrapes jobs, grades them with rules, runs an apply queue and watches the inbox; a Next.js dashboard; Playwright browser bots; and an Electron desktop agent that runs those bots on the user’s laptop with their own logins. Everything defaults to dry run, with per-site daily caps over a rolling 24 hours. LLMs are used only where rules can’t do the job: answering new form questions, tailoring resumes, drafting cold emails and sorting replies.",
      features: [
        "Scrapers for Greenhouse, Lever, Ashby, Workable, Wellfound, Naukri and more feed one jobs table, with dedup and stale-listing sweeps",
        "Rule-based grader scores each job on role, seniority, skills, location and pay, and writes out the reason",
        "Electron desktop agent pairs with the dashboard, runs Playwright bots beside the user’s own sessions, and updates itself",
        "Apply queue with per-site rolling 24-hour caps, a three-attempt limit, claim expiry, and dry run by default",
        "Answer engine fills forms cheapest-first: profile facts, saved answers, rules, fuzzy match, then an LLM that must pass a validator",
        "For unfamiliar forms, a Gemini vision step reads the page and returns structured JSON actions that the executor validates before running",
        "Logins, captchas and unknown required questions go to a needs-you queue; the answer is saved and reused on later forms",
        "Read-only Gmail watch classifies replies (interview, assessment, rejection, offer) and builds an interview prep pack",
        "Cold-email drafts to hiring teams with MX and SMTP address checks, sent only after the user approves the exact draft",
        "Bring-your-own AI keys, encrypted at rest; the router rotates keys and providers by tier",
      ],
      engineering:
        "Grading and the apply decision are rule-based, so they stay fast and explainable across thousands of jobs. LLM answers pass a strict validator, and anything uncertain goes to a human review queue. Retry limits, daily caps and loop guards live in code rather than prompts, and outcome tracking steers effort toward the channels that get replies: company career sites and direct outreach.",
      future:
        "Seniority-aware grading from the title and description, staged desktop-agent rollouts backed by saved-form tests, and an evaluation set for LLM form answers.",
    },
  },
  {
    slug: "theagency",
    name: "TheAgency",
    kicker: "AI sales workspace with a voice agent",
    aka: "Shipped as GETREACH",
    description:
      "An AI sales workspace for Indian local businesses: finds leads, messages them on WhatsApp, calls enquiries in Hindi or English, and builds and tracks their websites.",
    period: "2026 – Present",
    role: "Founder & AI Engineer",
    liveUrl: "https://theagency-production-a7e5fe04.up.railway.app/",
    tech: ["TypeScript", "Hono", "PostgreSQL", "React", "Python", "Pipecat", "Sarvam AI", "Electron"],
    status: "Live",
    tier: "featured",
    icon: "/images/icons/theagency.png",
    images: img("theagency-1", "theagency-2"),
    metrics: [
      { value: "1.3–1.8 s", label: "measured voice reply time" },
      { value: "150+", label: "automated tests incl. simulated callers" },
      { value: "5", label: "telephony providers behind one adapter" },
    ],
    story: {
      origin:
        "Built for the small businesses around me in India’s tier 2 and 3 cities: owners who get enquiries from IndiaMART, Justdial, WhatsApp and their own websites but have no sales team to answer them. The idea was one workspace that finds customers, replies instantly, calls in Hindi or English and runs their website, all from a phone.",
      solution:
        "Everything lives in one workspace with one sign-in. A Windows app runs on the owner’s own connection: it searches map listings, checks each business’s website and reads public posts from people asking for the product, and the server merges and scores every contact into one inbox. Each new enquiry gets an instant WhatsApp reply with the right catalogue file, followed by a consented call from a Hindi and English phone assistant that qualifies the lead, books a demo and files a report. The same workspace builds and hosts the business’s website, sends its form enquiries to the inbox and measures its traffic.",
      features: [
        "Phone assistant that answers and returns calls in Hindi, English and Hinglish, books demos and saves a transcript and summary",
        "Deterministic call brain: a state machine over the live transcript picks one next-best action per turn, so questions never repeat",
        "Telephony adapters for Exotel, Plivo, Vobiz, VoiceLink and Twilio behind one interface, plus a browser WebRTC test line",
        "Outbound calls follow fixed rules: consent within 7 days, never search-found leads, 9 AM to 9 PM, at most 2 attempts a day",
        "Every call is reviewed for AI disclosure, language, pricing accuracy and stop requests; the owner approves script changes",
        "Per-business RAG: a Gemini vision model turns a website, PDF or price-list photo into the catalogue the agent sells from",
        "Windows app finds leads on map listings, checks their websites and reads public buyer posts, all on the owner’s own connection",
        "One inbox that merges contacts by phone and email, scores them, and pulls in website, IndiaMART and Justdial enquiries",
        "WhatsApp campaigns from the owner’s own numbers with warm-up quotas, hourly caps, random gaps and automatic opt-outs",
        "Visual website builder with 20 section types, one-click shop sites from a lead, hosting, custom domains and FTPS export",
        "Cookieless website analytics with funnels, heatmaps, revenue, goals and alerts, plus share links and an MCP connector",
        "Multi-tenant workspaces with roles, a tenant-isolation test over every route, a platform admin panel and plan limits",
      ],
      engineering:
        "Sessions, rate limits, the job queue (FOR UPDATE SKIP LOCKED), live counts and locks all run on Postgres alone, with no Redis, so the whole platform is one database and two services. The voice pipeline is warmed at start-up and streams speech-to-text, the LLM and text-to-speech end to end, for measured replies of 1.3 to 1.8 seconds. Every telephony carrier sits behind one adapter interface, so switching providers is a configuration change.",
      future:
        "Tighter one- or two-sentence voice replies, a reply delay near 1 second once hosted in India, and a full pass on the eval suite with the production model. On the website side: a pre-publish checker, structured data, sitemaps and HTTPS for customers’ own domains.",
    },
    modules: [
      {
        name: "Voice agent",
        points: [
          "Each call runs one Pipecat pipeline: Silero VAD, speech-to-text, an LLM with tool calling, then text-to-speech; the same code serves phone lines and a browser WebRTC test page",
          "Hindi, English and Hinglish on Sarvam saaras:v4 speech-to-text in code-mix mode, the sarvam-105b LLM and the bulbul:v4 voice",
          "Swappable providers: Groq Whisper or Deepgram for speech; Gemini, Groq, xAI, OpenAI or Ollama for the LLM; ElevenLabs, Google or edge-tts for the voice",
          "Seamless mid-call failover across LLM keys, providers and voices, so the caller never hears silence",
          "Latency work: pipeline warm-up at start-up, cached greeting audio, a 0.6 s turn timeout, and speech-to-text muted while the assistant talks to stop echo",
        ],
      },
      {
        name: "Call campaigns and compliance",
        points: [
          "Tool calls to book a demo, schedule a callback, hand over to a person, record qualification, log an objection, mark do-not-call or wrong number, and end the call",
          "Every call records an outcome with a transcript and summary; a “not interested” becomes a dated callback",
          "Sales stages enforced in code (open, value, qualify, close) ending in one of four exits, tagged hot, nurture or disqualified with a handover note",
          "Calling rules based on India’s TRAI regulations: consent within 7 days, 9 AM to 9 PM, 2 attempts a day, a do-not-call list and AI disclosure in the greeting",
          "Live dialling stays off behind a flag until operator paperwork is done; campaign hours can only narrow the legal window",
        ],
      },
      {
        name: "Call review and learning",
        points: [
          "Every call gets rule-based checks plus an optional LLM review of each sales step, pricing and claims",
          "Call reviews turn into suggested script rules and new questions become FAQ answers; nothing changes until the owner approves",
          "Opening lines are A/B tested with Thompson sampling; a call wins if it ends in a meeting, an agreed callback or a hot lead",
          "Interest score combines the caller’s words with voice cues (loudness, pitch, answer delay), with a per-workspace logistic regression after 100 calls",
          "Test bench: scripted eval calls in Hindi, English and Hinglish, a role-played shopkeeper with an AI judge on 8 criteria, and a simulated-caller bench",
        ],
      },
      {
        name: "Lead discovery",
        points: [
          "Saved searches hold business types, regions expanded into cities, sources and a schedule",
          "Map search runs in a hidden window on the owner’s PC at a human pace and returns names, phone numbers and ratings",
          "Website research flags sites that are down, slow, not mobile-ready, missing HTTPS or a WhatsApp button, and says what to offer",
          "Buyer signals read public posts on Reddit, LinkedIn, X, YouTube and the web from people asking for a product, filtering out sellers",
          "A daily “Today’s customers” list: quiet past enquiries plus uncontacted map results, each with the reason it was picked",
        ],
      },
      {
        name: "Inbox and enquiry autopilot",
        points: [
          "One inbox for every source: merge by phone or email, scoring, history, notes, CSV export and import from spreadsheets or contacts",
          "A new enquiry triggers an instant WhatsApp reply with the best-matching catalogue file, a scheduled AI call and an owner alert",
          "Agreed callbacks are redialled on time; if nobody answers an urgent-lead alert within 10 minutes, the assistant phones the owner",
          "Quotations go out on WhatsApp with an optional UPI pay link, and a Google review request follows a day after a sale",
          "Hot-lead alerts by Telegram, webhook or push, and an evening summary in Hindi or English",
        ],
      },
      {
        name: "WhatsApp outreach",
        points: [
          "Campaigns with templates, message variants, a personalised audience, preview, daily caps, sending hours and up to five follow-ups",
          "Messages go from the owner’s own numbers, linked as WhatsApp devices in the desktop app",
          "Pacing per number: 200 a day at first rising to 1,500 over a month, 80 an hour, 45 to 120 seconds between messages",
          "A “stop” reply in Hindi, Hinglish or English removes the number from both WhatsApp and calls",
        ],
      },
      {
        name: "IndiaMART and Justdial",
        points: [
          "The desktop app checks seller dashboards in the owner’s real Chrome, keeps the sign-in on the PC and sends new enquiries to the inbox",
          "An endpoint for IndiaMART’s Push API with a rotatable signed URL per workspace, so enquiries arrive with the computer off",
          "Marketplace follow-up plans at set hours: reminder, benefit, proof, offer, question, last call",
        ],
      },
      {
        name: "Website builder",
        points: [
          "Visual editor with 20 section types, drag and drop, themes, undo and redo, saved versions and a code view",
          "Builds a complete shop site from a lead in one click, with industry layouts for coaching, property, clinics and more",
          "Publishes to a hosted path, by FTPS upload or as a zip; custom domains are verified by CNAME or TXT",
          "Every published site gets analytics, its forms post into the inbox, and variants can be A/B tested with a winner check",
        ],
      },
      {
        name: "Analytics",
        points: [
          "Cookieless tracker with overview, funnels, retention, sources, heatmaps, revenue, performance, errors, goals and alerts",
          "Visits from AI assistants count as their own channel; form leads keep their source when they reach the inbox",
          "Share links, read-only API keys and a built-in MCP server so an AI assistant can query the reports",
        ],
      },
      {
        name: "Online presence",
        points: [
          "A 25-step launch checklist per client, with website, HTTPS, sitemap, analytics and forms checked automatically",
          "Recipe engine tries a saved click path, then backups, then a vision model reading a screenshot, and finally asks a person",
          "A person’s correction becomes a new recipe version, promoted after 3 good runs",
        ],
      },
      {
        name: "Bolo and onboarding",
        points: [
          "Describe the problem by voice in Hindi, Hinglish or English and get a plan that starts a search and a call script in one tap",
          "Three-question setup produces a first offer and a ready search, backed by 12 industry packs",
          "The whole interface is in Hindi and English, with a saved language switch",
        ],
      },
      {
        name: "Creative studio",
        points: [
          "Writes 30-second video scripts with a hook and poll options in English, Hindi or Hinglish across four personas",
          "Drafts wait in a review queue, and prompts use only facts the business has saved, never invented statistics or testimonials",
        ],
      },
      {
        name: "Desktop app",
        points: [
          "Electron Windows app with an encrypted, revocable device token, tray controls, pause, a workspace picker and start with Windows",
          "Runs map search, website research, buyer signals, WhatsApp sending and portal checks on the owner’s connection",
          "Diagnostics queued on disk until sent; updates install themselves through a CI release pipeline",
        ],
      },
      {
        name: "Admin and multi-tenancy",
        points: [
          "Owner, admin, member and viewer roles with one access check, and a test that hits every route as an outsider and a signed-out user",
          "Postgres only, no Redis: sessions, rate limits, event queue, live counts, report cache and locks",
          "Platform admin panel with workspace health, audit log, diagnostics and AI keys; AI use is capped per workspace",
          "Load-tested at 1,000 concurrent users: 30,865 requests in 96 seconds, every one served, p95 of 338 ms",
        ],
      },
      {
        name: "Billing and accounts",
        points: [
          "Plans defined once in code and shared by the pricing page, limit checks and billing screen",
          "Going over a limit returns an upgrade prompt; lapsed plans fall back to free",
          "Razorpay checkout with signed confirmation and a webhook, plus verification, invites, data export and account deletion",
        ],
      },
    ],
  },
  {
    slug: "go2billing",
    name: "Go2Billing",
    kicker: "GST billing and POS suite",
    description:
      "GST billing and POS software for Indian shops that runs on the devices they already own, with Android, desktop and fully offline editions on one backend.",
    period: "Sep 2025 – Present",
    role: "Founder & Full Stack Engineer",
    liveUrl: "https://go2billingsoftware.com/",
    tech: ["Node.js", "Express", "PostgreSQL", "React Native", "Electron", "SQLCipher", "Zustand"],
    status: "Live",
    tier: "spotlight",
    icon: "/images/icons/go2billing.png",
    tagline: "GST billing and POS software for Indian shops, on the phones and PCs they already own, online or offline.",
    badge: "117 paying users",
    images: img("go2billing-1", "go2billing-2"),
    metrics: [
      { value: "117", label: "paying users" },
      { value: "40%", label: "faster transactions on the mobile app" },
      { value: "4", label: "editions on one backend" },
    ],
    story: {
      origin:
        "It started at my father’s billing-machine business in Lucknow. The shops buying his machines needed GST billing, stock and customer credit in one place, on the phones and PCs they already own, working whether or not the internet is up.",
      solution:
        "One Express and PostgreSQL backend serves an Android POS, an Electron desktop counter that stores data locally and syncs, a fully offline edition on an encrypted local database, an owner web app and an internal admin panel. Feature flags control what each plan unlocks. It’s sold alongside my father’s billing-machine business in Lucknow.",
      features: [
        "GST invoicing with per-item tax slabs, stock tracking, customer credit (khata) and sales, profit and GST reports",
        "One Express and PostgreSQL backend using hand-written parameterised SQL, no ORM, for every client",
        "Electron desktop POS that keeps data locally and syncs to the backend whenever a connection is available",
        "Fully offline edition on an SQLCipher-encrypted database that goes online only to activate the licence",
        "Android POS in React Native with Expo Router and Zustand",
        "Multi-tenancy with data isolation at the database and application level, plus UPI payments",
        "Feature access resolved in order: plan defaults, then admin overrides, then per-user overrides",
        "Staff permissions across 18 modules (view, create, edit, delete) set by the owner",
        "Every change is queued until the server confirms it, bill numbers are never reused, and logout waits for pending data to sync",
        "Marketing site with SEO landing pages, a no-signup live demo, and lead and review capture",
      ],
      engineering:
        "Offline-first from the ground up: the device holds the working copy of the data, every write goes into a sync queue that clears only when the server confirms it, and restores merge rather than replace. One backend with plan-level feature flags serves four editions, so a feature ships to every client at once.",
      future:
        "Move logic shared by the separate apps into one package, add automated tests for sync, bill numbering and restore, and publish the Android app on the Play Store.",
    },
  },
  {
    slug: "go2gst",
    name: "Go2GST",
    kicker: "GST and income-tax helper",
    description:
      "A tax helper for Indian small businesses: scan purchase bills, check supplier GSTINs, reconcile GSTR-2B and prepare GSTR-1, GSTR-3B and ITR drafts for CA review.",
    period: "Dec 2026 – Present",
    role: "Founder & Engineer",
    liveUrl: "https://go2gst.up.railway.app/",
    tech: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Firebase Auth", "Tesseract.js"],
    status: "Live",
    tier: "featured",
    icon: "/images/icons/go2gst.png",
    images: img("go2gst-1"),
    metrics: [
      { value: "58", label: "API routes, each gated by an auth test" },
      { value: "5", label: "AI providers with failover" },
      { value: "₹499", label: "per month, Pro plan" },
    ],
    story: {
      origin:
        "A natural next step from Go2Billing: the same shop owners spend month-end matching purchase bills against GSTR-2B by hand and sending their CA a zip of photos on WhatsApp. Go2GST turns a photo of a bill into clean books that feed every return.",
      solution:
        "Owners photograph or upload purchase bills. An OCR and AI pipeline reads the supplier, GSTIN, items and tax, validates them, and stores the original privately. The same records drive GSTR-2B matching, GSTR-1 and GSTR-3B drafts and an income-tax draft. An invited CA reviews a frozen snapshot, and the user still files on the government portal.",
      features: [
        "Bill capture: OCR in English and Hindi or PDF text, then classify, extract, validate and decide input tax credit",
        "GSTIN format and checksum validation confirms every supplier at scan time",
        "GSTR-2B matching by supplier, document, type and financial year; flags date and tax gaps, duplicates and amendments",
        "GSTR-1 file and GSTR-3B figures from the same books, using the thresholds that apply to each filing period",
        "CA access by phone-number invite and consent; clients submit frozen monthly drafts that the CA approves or returns",
        "AI routing across Groq, Gemini, NVIDIA, OpenRouter and Cerebras, with quotas reserved atomically per account",
        "ITR draft engine: old vs new regime, presumptive income under 44AD/44ADA and advance tax, fed from the GST books",
        "Invoices kept in a private bucket and served through one-minute signed URLs; other accounts get a 404",
        "Razorpay subscriptions with webhook-driven access and a GST invoice per payment, numbered by financial year",
        "Self-serve account export and deletion with a recent sign-in, a 24-hour wait and a daily cleanup worker",
      ],
      engineering:
        "The test suite enumerates every API route file and requires an authentication or service test for each handler, so every endpoint ships covered. AI calls route across five providers with automatic failover, and each attempt is reserved atomically so AI cost per account stays bounded.",
      future:
        "WhatsApp and email bill capture, a Hindi interface, and a partnership with a licensed GST data provider for automatic GSTR-2B fetch and filing. Extraction has to clear a release gate of 300 real anonymised invoices at 95% accuracy per field.",
    },
  },
  {
    slug: "wingman",
    name: "Wingman",
    kicker: "Desktop meeting copilot",
    description:
      "A local-first desktop copilot for live calls: transcribes both sides, catches the question and drafts an answer grounded in your own notes, on your own AI keys.",
    period: "2026",
    role: "Founder & Engineer",
    liveUrl: "https://wingman-production-64c6dd91.up.railway.app/",
    tech: ["Electron", "React", "TypeScript", "Zustand", "Fastify", "PostgreSQL", "whisper.cpp"],
    status: "Beta",
    tier: "featured",
    icon: "/images/icons/wingman.png",
    images: img("wingman-1", "wingman-2"),
    metrics: [
      { value: "5", label: "LLM providers, fastest answers first" },
      { value: "14", label: "desktop releases shipped" },
      { value: "1.5 s", label: "of silence before an answer fires" },
    ],
    story: {
      origin:
        "Built for live interviews and calls, where the right detail from your own past work is hard to recall under pressure. Wingman listens alongside you and drafts answers grounded in your own resume, notes and the job description, from an app on your own PC.",
      solution:
        "An Electron app records your mic and the call audio as two separate speakers, transcribes through Deepgram streaming or local whisper.cpp, joins fragments into whole turns, and streams a draft answer into a small overlay. The draft draws on a local search index of your resume, notes and job description. Questions go to whichever of five providers has lately been fastest to its first word, with failover. A small Fastify and Postgres server handles sign-up, approval, gated downloads and anonymous numbers-only telemetry.",
      features: [
        "Two-channel capture (mic as “me”, system audio as “them”) via Deepgram streaming or local whisper.cpp with an energy VAD",
        "Turn aggregation and echo filtering, so auto-answer fires on whole questions, not fragments",
        "Local RAG: section-aware chunking, embeddings and an on-disk vector store with per-question relevance gating",
        "Router over Groq, Gemini, OpenAI, xAI and Moonshot, ordered by measured time-to-first-word, with automatic failover",
        "Model self-healing: when a provider retires a model, Wingman picks a same-family replacement automatically",
        "Screen answers: capture and crop on demand; a tiny fingerprint lets an unchanged screen replay its earlier answer",
        "Mock interview mode with role- and JD-grounded questions, per-answer feedback and a closing summary",
        "API keys encrypted with the OS keychain; logs pass a secret-redaction filter before leaving the PC",
      ],
      engineering:
        "Speech-to-text fragments are joined into whole turns, the interviewer’s echo is filtered from the mic channel, and an answer fires after 1.5 seconds of interviewer silence, so drafts respond to complete questions. Providers are ranked live by measured first-word latency, so the fastest one answers first.",
      future:
        "A Mac build and server-signed licensing for a Pro tier, plus automated audio, reconnection and session tests and built-in consent reminders.",
    },
  },
  {
    slug: "localjobs",
    name: "LocalJobs",
    kicker: "Hyperlocal hiring platform",
    description:
      "A Hindi-first job platform for blue-collar work in India’s tier 2 and 3 cities: phone OTP sign-in, nearby jobs and direct employer contact, no CV needed.",
    period: "2026",
    role: "Founder & Engineer",
    liveUrl: "https://localjobnearyou.up.railway.app/",
    tech: ["React 19", "Vite PWA", "TypeScript", "Express", "PostgreSQL 16", "Kysely", "Firebase Auth"],
    status: "Live",
    tier: "featured",
    icon: "/images/icons/localjobs.png",
    images: img("localjobs-1", "localjobs-2"),
    metrics: [
      { value: "214", label: "test files across API and app" },
      { value: "53", label: "database migrations" },
      { value: "2", label: "languages on every screen" },
    ],
    story: {
      origin:
        "Blue-collar hiring in India’s tier 2 and 3 cities still runs through agents and word of mouth, and most job apps assume English, a CV and a high-end phone. LocalJobs was built for workers who think in Hindi, want work nearby and want their number kept private until a real employer asks.",
      solution:
        "A Hindi-first web app, installable on phones, with an Express API. Workers sign in with a phone OTP, see jobs near them and apply in a few taps without a CV. Employers post jobs, review applicants and schedule interviews, and a worker’s number stays private until an employer unlocks it, with the worker notified when that happens.",
      features: [
        "Firebase phone OTP exchanged for the API’s own short-lived access token and refresh token; roles live only in the database",
        "Payments, credits and applications run through idempotent SQL functions",
        "Nearby-job search in plain PostgreSQL: indexed bounding-box filter, then haversine distance over a chosen radius",
        "Recommendations scored in SQL on skills overlap, distance, salary fit and recency",
        "Contact unlocks spend a credit once per employer-worker pair, with a daily cap and no-show refunds",
        "GST-inclusive invoices with row-locked numbering per financial year and PDFs in a Hindi-safe font",
        "Background worker for expiries, monthly credits, interview reminders and morning job alerts",
        "KYC documents private behind short-lived signed URLs; stored Aadhaar numbers masked to the last four digits",
        "Every screen in Hindi and English, with landing copy shipped in the page so the first screen never waits",
        "Admin console with employer verification, report handling, audit log and role-based staff access",
      ],
      engineering:
        "Money, credits and application state are enforced by database constraints and SQL functions. The app connects as a restricted database user that can only read and write rows and call those functions, and the credit ledger and admin log are append-only. Tests that touch data run against a real PostgreSQL 16 through Testcontainers instead of mocks, and CI builds, migrates and boots the production image before every merge.",
      future:
        "A custom domain, Hindi and English WhatsApp job alerts, and employer payments once payment-account verification is complete.",
    },
  },
  {
    slug: "autorag",
    name: "AutoRAG",
    kicker: "Multi-tenant RAG platform",
    description:
      "Upload documents and get a grounded chat with citations, a knowledge graph, an MCP endpoint and an embeddable widget that learns from feedback.",
    period: "Apr – Sep 2026",
    role: "Creator",
    liveUrl: "https://autorag-web-production.up.railway.app",
    tech: ["FastAPI", "PostgreSQL", "Redis", "Celery", "FAISS", "NetworkX", "React"],
    status: "Live",
    tier: "featured",
    icon: "/images/icons/autorag.png",
    images: img("autorag-1", "autorag-2"),
    metrics: [
      { value: "3", label: "retrievers fused per query" },
      { value: "4", label: "ways to query: API, MCP, Slack, widget" },
      { value: "3", label: "LLM providers in the fallback chain" },
    ],
    story: {
      origin:
        "Every team I worked with wanted answers grounded in its own documents, and every time that meant wiring parsing, chunking, embeddings and retrieval by hand. AutoRAG packages the whole pipeline: upload anything, and get a chat that cites its sources and tells you what your documents don’t cover yet.",
      solution:
        "Uploads (PDFs, Office files, spreadsheets, images, URLs or raw text) are parsed, chunked and indexed by a Celery worker into FAISS vectors, a TF-IDF keyword index and a NetworkX knowledge graph. Queries run hybrid retrieval merged with Reciprocal Rank Fusion, an optional agentic loop that searches again for what’s missing, and a claim-level grounding check before the answer returns with citations. The same knowledge base is served through a REST API, an MCP endpoint, a Slack command and an embeddable widget.",
      features: [
        "Hybrid retrieval: FAISS vector search, TF-IDF keyword search and graph traversal merged with Reciprocal Rank Fusion",
        "Agentic retrieval loop that judges what is still missing and searches again, up to three rounds",
        "Claim-level grounding check that splits each answer into claims and verifies every one against the retrieved chunks",
        "Content-gap ledger that clusters unanswered questions so owners know which documents to add",
        "MCP endpoint (JSON-RPC 2.0, streamable HTTP) so AI agents can search a knowledge base directly",
        "Embeddable widget with session memory, visual citations, lead capture and human handover",
        "Per-tenant quotas, JWT and API-key auth, and a rate-limited public demo",
        "Feedback loop that retunes retrieval weights per dataset",
      ],
      engineering:
        "Document processing runs in a Celery worker so heavy parsing never blocks the async API. The agentic loop only enriches the pool of retrieved chunks and hands it back to the standard pipeline, so re-ranking, context budgeting, grounding and citations work the same either way. Usage is metered only on successful requests.",
      future:
        "A distributed vector store in place of single-node FAISS, workers that scale with queue depth, and read replicas for query-heavy tenants.",
    },
  },
  {
    slug: "go2-operations-suite",
    name: "Go2 Operations Suite",
    kicker: "Ticketing, parking and payroll",
    description:
      "Offline-first operations software for Indian small businesses: bus conductor ticketing, parking-gate ticketing and desktop payroll, each on a TypeScript API.",
    period: "2025 – 2026",
    role: "Founder & Engineer",
    tech: ["React Native", "Kotlin", "Electron", "TypeScript", "Fastify", "Express", "PostgreSQL"],
    status: "In progress",
    tier: "product",
    images: img("go2-payroll-1", "go2-suite-1"),
    metrics: [
      { value: "3", label: "offline-first products" },
      { value: "170", label: "commits on Busticket" },
      { value: "214", label: "payroll API endpoints" },
    ],
    story: {
      origin:
        "Grew out of Go2Billing: bus operators, parking lots and small employers still run on paper tickets, cash tallies and spreadsheets, often where the network drops out. The suite brings the same offline-first approach to each of them.",
      solution:
        "Three products share one pattern: save the transaction on the device first, print on ordinary Bluetooth thermal printers, and sync to a TypeScript API on PostgreSQL. Go2 Busticket runs a conductor’s whole duty offline, Go2 Parking handles check-in, fees and receipts at the gate, and Go2 Payroll is an Electron desktop app with Indian statutory calculators and a payroll-run workflow.",
      features: [
        "Native Kotlin SQLite ledger with atomic ticket, payment and counter writes and an idempotent sync outbox",
        "Versioned fare rules copied onto each ticket in integer paise, so later fare changes never alter history",
        "Printer and payment hardware behind small interfaces with simulators, so logic is testable without devices",
        "Parking fee engine with grace period, base plus hourly rate, overnight flat rate and a cap; QR-coded receipts",
        "Payroll runs that move from draft to processed, finalized and paid; a paid run can’t be reverted",
        "Income tax (both regimes), PF/EPS/EDLI, ESI and professional-tax calculators with loan and advance recovery",
      ],
      engineering:
        "Every transaction is written to a local ledger first and synced through an idempotent outbox, so a conductor or gate attendant keeps working with or without a network. Printer and payment hardware sit behind small interfaces with simulator versions, so fare, ticket and sync logic is covered by automated tests.",
      future:
        "Rollout on 58 and 80 mm thermal printers, card and pass terminal integration, and multi-tenant payroll with backup and restore.",
    },
    modules: [
      {
        name: "Go2 Busticket",
        points: [
          "Offline conductor loop: sign-in, duty, stage selection, fare, payment, print, reconciliation and sync",
          "Native Kotlin SQLite ledger with atomic writes and a hashed, idempotent sync outbox",
          "Shared TypeScript package for fares, stages and money; the fare used is saved on every ticket",
          "Thermal receipts over a Kotlin Bluetooth bridge with a durable, retryable print queue",
          "Inspector flow with penalties priced through the same fare engine",
          "Fastify and PostgreSQL API with forward-only migrations and an owner console for staff, routes, fares and trips",
        ],
      },
      {
        name: "Go2 Parking",
        points: [
          "Owner, Manager and Attendant roles; pricing and reports limited to owners and managers",
          "Check-in and check-out tickets across seven Indian vehicle classes, with lost-ticket fees",
          "Fee engine with grace period, hourly rate, overnight flat rate and maximum cap, covered by unit tests",
          "Bluetooth thermal receipts with a QR code of the ticket number",
          "Express, Prisma and PostgreSQL API with refresh tokens, rate limiting and activity logs",
        ],
      },
      {
        name: "Go2 Payroll",
        points: [
          "Electron and React desktop app packaged as a portable Windows executable",
          "Express and Prisma backend with modules for attendance, leave, salary, tax, banking, self-service and recruitment",
          "Payroll runs process each employee, then finalize, with a guarded revert and a month-on-month variance report",
          "Statutory calculators for income tax, PF/EPS/EDLI, ESI and professional tax, plus monthly TDS and payslip PDFs",
          "Authenticator-app login codes, role-based route guards and geofenced attendance",
        ],
      },
    ],
  },
  {
    slug: "murari",
    name: "MURARI",
    kicker: "Personal desktop agent",
    description:
      "A voice-first desktop agent in Tauri and Rust: on-device speech, app control through accessibility trees, spending limits and an action journal.",
    period: "2026 – Present",
    role: "Creator",
    tech: ["Tauri 2", "Rust", "React", "TypeScript", "Python", "whisper-rs", "QuickJS"],
    status: "In progress",
    tier: "product",
    icon: "/images/icons/murari.png",
    images: [],
    metrics: [{ value: "21k", label: "lines of Rust" }],
    story: {
      origin:
        "I wanted a voice-first assistant that lives on my own PC: one that reads and uses the apps I actually work in, does short tasks for me, keeps my data and logins on the machine, and asks before anything irreversible.",
      solution:
        "A Tauri 2 app with about 21k lines of Rust: on-device Whisper for voice commands, and an operate loop that reads windows through Windows UI Automation or macOS Accessibility and acts step by step. It adds a hidden headless browser, a Chrome extension over native messaging, a QuickJS sandbox for tools it writes for itself, local memory, routines and Telegram control from your phone. A Python sidecar runs research sweeps.",
      features: [
        "Push-to-talk voice commands transcribed on-device with whisper-rs (Metal on macOS, CPU elsewhere)",
        "Operate loop that lists a window’s controls via Windows UI Automation or macOS Accessibility and acts one numbered step at a time",
        "Per-action and per-day spending limits read off the button about to be pressed, plus a local journal of every submit or send",
        "Narrow learned trust: after three identical approvals, offers to stop asking for that exact action and amount only",
        "Self-written tools run as JavaScript in an embedded QuickJS engine with no file, network or system access",
        "Telegram control through the user’s own bot, paired by one-time code; every other chat is ignored",
        "Background web tasks in a separate headless Chrome profile, never taking the user’s mouse or keyboard",
        "Signed auto-updates through the Tauri updater, and per-stage run traces so latency is measured, not guessed",
      ],
      engineering:
        "Spending limits and approvals live in the native Rust layer, each bound to the exact action it covers. Perception goes accessibility-tree text first, OCR second and pixels last, because structured text is smaller, searchable and exact. Self-written tools run in a sandboxed QuickJS engine with no file, network or system access.",
      future:
        "A typed Rust agent core, complete everyday tasks on local or bring-your-own-key models, an encrypted per-user vault and guided onboarding.",
    },
  },
  {
    slug: "pulse-analytics",
    name: "Pulse Analytics",
    kicker: "Cookieless web analytics",
    description:
      "Privacy-first web analytics with lead capture, session replay and an MCP server, so an AI assistant can read your site’s numbers directly.",
    period: "May 2026 – Present",
    role: "Creator",
    liveUrl: "https://pulse-analytics-production-8bfd.up.railway.app/",
    githubUrl: "https://github.com/deepanshuvermaa/pulse-analytics",
    tech: ["TypeScript", "Hono", "PostgreSQL", "Drizzle ORM", "Redis Streams", "React", "Vitest"],
    status: "Live",
    tier: "product",
    images: img("pulse-analytics-1", "pulse-analytics-2"),
    story: {
      origin:
        "I wanted to know what visitors do on my own products without cookie banners or a heavyweight analytics suite, and to ask an AI assistant about it in plain English. Pulse is the tracker this portfolio itself runs on.",
      solution:
        "A one-line script posts events to a collector that validates them, filters bots, resolves a cookieless identity and pushes them onto a Redis Stream. An ingest worker batch-writes into monthly-partitioned Postgres tables, and a rollup worker computes sessions and daily stats in each project’s timezone. The dashboard, a read-only API and an MCP server all read from those rollups.",
      features: [
        "Cookieless identity: a SHA-256 of a daily-rotating salt, project, IP and user agent; nothing stored on the device",
        "Durable ingest through Redis Streams consumer groups into monthly-partitioned Postgres events",
        "Idempotent collection: tracker-stamped event IDs with a unique index, so every event is counted exactly once",
        "MCP server exposing overview, funnel, retention and lead reports to AI assistants, plus an Export for AI report",
        "Session replay with rrweb, inputs masked by default and opt-out elements never captured",
        "A/B experiments with significance testing and multi-touch attribution across five models",
        "Leads hub with form capture, plus rage-click, dead-click and quick-back signals",
      ],
      engineering:
        "Collection, ingest and rollups are separate stages joined by a durable stream, so traffic spikes queue instead of slowing the site. Events are deduplicated on (project, event ID, timestamp), which fits the monthly partitions, and the daily salt is discarded after 48 hours so visitors can’t be tracked across days.",
      future: "Scheduled email reports, lead webhooks and geo breakdowns on by default.",
    },
  },
  {
    slug: "dalal-street-journal",
    name: "The Dalal Street Journal",
    kicker: "Deterministic paper-trading engine",
    description:
      "A paper-trading engine for crypto, US and NSE equities where codified investor rules and personas vote and a risk desk holds the veto. No real money.",
    period: "Jul – Aug 2026",
    role: "Creator",
    githubUrl: "https://github.com/deepanshuvermaa/trading-engine",
    tech: ["Python", "FastAPI", "pandas", "TA-Lib", "ccxt", "yfinance", "PostgreSQL"],
    status: "Open source",
    tier: "product",
    images: img("trading-engine-2"),
    metrics: [
      { value: "10", label: "codified investor personas" },
      { value: "150+", label: "rules in the registry" },
      { value: "0", label: "LLM calls in the trading loop" },
    ],
    story: {
      origin:
        "I wanted to learn how disciplined traders think, so I turned their written rules into code. Every decision the engine makes can be replayed and explained, and the dashboard publishes it all as a morning newspaper.",
      solution:
        "A Scout loop discovers a live universe across crypto, US and NSE equities, scores setups on technical and structural indicators and checks each candidate against a YAML registry of codified investor rules. Ten deterministic personas vote, a risk engine with absolute veto sizes the trade, and a faster Sentry loop marks and trails open paper positions. The Dalal Street Journal dashboard publishes the book, the decision audit and daily reports.",
      features: [
        "No LLM in the trading loop: the same inputs always give the same decision",
        "Rule engine reports pass or fail per rule with the investor, threshold and actual value",
        "Ten investor personas (Livermore, Minervini, Dalio, Thorp and more), each applying a fixed scoring lens",
        "Risk desk with absolute veto, a drawdown gate, position limits and per-market cost accounting",
        "Keep-or-revert learning loop scored on walk-forward, out-of-sample Sharpe",
        "Anchor guard that hashes the human-owned metric, holdout and veto files so the optimizer can’t move its own goalposts",
        "NSE rolling-universe backtest rebuilt from historical bhavcopy data with no lookahead",
      ],
      engineering:
        "Every position stores its currency and FX rate, so results stay exact across markets and restarts. Because the system tunes itself, the metric, holdout scheme and veto rules live in hash-checked anchor files the optimizer can’t edit. The engine is paper-only by design and refuses to start in live mode.",
      future: "Authenticated dashboard controls and durable persistence by default, then a public deployment of the Journal.",
    },
  },
  {
    slug: "kravr",
    name: "Kravr",
    kicker: "Cook, order or dine out",
    description:
      "Type a dish and a budget, and Kravr compares cooking it, ordering it or dining out, using live Swiggy data through Swiggy’s MCP servers. Approved for the Swiggy Builders Club.",
    period: "Apr – Aug 2026",
    role: "Creator",
    githubUrl: "https://github.com/deepanshuvermaa/swiggy-prism",
    tech: ["TypeScript", "Node.js", "Model Context Protocol", "OAuth 2.1 PKCE", "Groq", "Vitest"],
    status: "Open source",
    tier: "product",
    icon: "/images/icons/kravr.png",
    images: img("kravr-1"),
    metrics: [
      { value: "35", label: "MCP tools across 3 servers" },
      { value: "61", label: "test cases" },
      { value: "4", label: "eating personas" },
    ],
    recognition: {
      title: "Approved for the Swiggy Builders Club",
      detail: "Swiggy approved my application on 24 June 2026, under Kravr’s first name, Swiggy Prism.",
      image: "/images/work/swiggy-builders-club.webp",
      alt: "Swiggy Builders Club email banner: Your application is Approved! Welcome to the Swiggy Builders Club.",
    },
    story: {
      origin:
        "Every evening the same question: for this dish, this budget and this many people, should I cook, order or go out? Answering it meant three apps and mental maths, so I built one that does the comparison.",
      solution:
        "Kravr parses a request like “butter chicken for 4, budget ₹800” and queries Swiggy’s Food, Instamart and Dineout MCP servers on the user’s own account. It builds a grocery cart within budget with a knapsack optimizer, finds the best delivery option with coupons applied, checks table availability, and scores all three channels with persona weights.",
      features: [
        "Three-channel decision engine scoring cook, order and dine out on cost, time and health",
        "Knapsack optimizer that picks Instamart items to cover a recipe within budget, with unit conversion",
        "Personas (Foodie, Gym Freak, Balanced, Budget Saver) with a per-channel bias",
        "Paste a YouTube recipe and an LLM extracts the ingredients into the cart",
        "Pantry awareness, plus veg, vegan, Jain, keto and diabetic filters",
        "7-day meal plans and a group-order mode that splits cooking and ordering",
        "OAuth 2.1 PKCE sign-in to Swiggy with dynamic client registration",
      ],
      engineering:
        "Each persona is a fixed weight vector plus a channel bias, so the same request always gives the same recommendation and the scorer is unit-tested. The Swiggy clients sit behind an adapter with mock versions of all three MCP servers, so the engine and optimizer are tested without a live account.",
      future: "Price alerts and a yearly food recap.",
    },
  },
  {
    slug: "airdraw",
    name: "AirDraw",
    kicker: "Draw in the air on video calls",
    description:
      "A Chrome extension that turns hand gestures into ink on your webcam feed, so everyone on a Meet, Zoom or Teams call sees what you draw in the air.",
    period: "Jun 2026",
    role: "Creator",
    githubUrl: "https://github.com/deepanshuvermaa/air-canvas",
    tech: ["TypeScript", "Chrome Extensions MV3", "MediaPipe", "Canvas API", "MediaStream API", "Vite"],
    status: "Open source",
    tier: "product",
    icon: "/images/icons/airdraw.png",
    images: [],
    story: {
      origin:
        "Explaining something visually on a call meant opening a whiteboard, sharing it and switching back. I wanted to just point at the camera and draw, and have everyone see it.",
      solution:
        "AirDraw wraps the camera request on Google Meet, Zoom Web and Teams Web. Each frame goes through MediaPipe Hand Landmarker on the device, a gesture state machine turns finger poses into pen up, pen down, erase or select, and the ink is drawn onto the frame. The meeting app receives the composited stream as its camera, so every participant sees the drawing and nobody else installs anything.",
      features: [
        "Ink composited into the video itself, so it works on every meeting platform with no backend",
        "On-device hand tracking with 21 landmarks; no frames leave the machine",
        "Gestures: point to draw, peace sign to lift the pen, fist to stop, open palm to erase, pinch to click",
        "Catmull-Rom smoothing and shape snapping for clean circles, lines, rectangles and arrows",
        "Laser-pointer mode, colours, stroke widths, undo and redo, and export",
        "Screen annotation mode with keyboard shortcuts",
      ],
      engineering:
        "Intercepting the camera stream instead of drawing over the screen is what makes it platform-independent. The MediaPipe model loads through a blob URL in the page’s main world to fit meeting sites’ strict security policies, and finger extension is measured from the wrist for stable gestures.",
      future: "Chrome Web Store release, then Firefox and Edge.",
    },
  },
  {
    slug: "zerobuild",
    name: "ZeroBuild",
    kicker: "AI website builder",
    description:
      "Describe a business and get a multi-page website you can edit by chat or by hand, then publish to a subdomain, a custom domain, a zip or FTP.",
    period: "May – Nov 2026",
    role: "Creator",
    githubUrl: "https://github.com/deepanshuvermaa/ZeroBuild",
    tech: ["React", "TypeScript", "Express", "PostgreSQL", "Drizzle ORM", "Zustand", "dnd-kit"],
    status: "Open source",
    tier: "product",
    images: img("zerobuild-1"),
    metrics: [{ value: "19", label: "section types" }],
    story: {
      origin:
        "Small businesses around me needed decent websites without agency budgets. ZeroBuild generates a real multi-page site from a short brief and keeps it fully editable afterwards.",
      solution:
        "ZeroBuild plans the brand, pages and sections from a brief, then writes each page with live progress in the editor. Pages are built from a library of schema-checked section types and can be edited by drag-and-drop, a property panel, a code editor or chat. Published sites render through the same components as the editor.",
      features: [
        "Two-stage generation: one call plans the site, then one call per page, two pages at a time",
        "Chat editing through targeted operations, with undo on every reply",
        "19 section types (hero, menu, pricing, FAQ, job board and more)",
        "One renderer shared by the editor and published sites, with container-query device previews",
        "Publish to a subdomain, a DNS-verified custom domain, a zip or FTPS",
        "Cookieless visit counting and form capture on every published page",
        "Provider routing across Gemini, Groq and OpenRouter",
      ],
      engineering:
        "Chat edits come back as a short list of operations applied to the current site, so layout, colours and untouched sections stay exactly as they were, and undo per message is cheap. Sharing one renderer between editor and published site means what you edit is exactly what ships.",
      future: "Stock photography, one-click publish, version history and pre-publish performance and SEO checks.",
    },
  },
  {
    slug: "life",
    name: "LIFE",
    kicker: "Personal operating system",
    description:
      "An offline-first PWA for tasks, schedule, expenses, habits, notes, journal and a collaborative canvas, synced across devices.",
    period: "Sep 2025 – Present",
    role: "Creator",
    liveUrl: "https://lifetodoapp.pages.dev/",
    githubUrl: "https://github.com/deepanshuvermaa/Todo-App",
    tech: ["React", "Zustand", "IndexedDB", "Cloudflare D1", "Durable Objects", "Excalidraw", "Workbox"],
    status: "Live",
    tier: "product",
    icon: "/images/icons/life.png",
    images: img("life-1", "life-2"),
    metrics: [{ value: "15+", label: "modules in one app" }],
    story: {
      origin:
        "My days were spread across a to-do app, a calendar, an expense tracker, a notes app and a whiteboard. LIFE is the one app I actually use every day, built to work instantly even on a bad connection.",
      solution:
        "Every action updates a Zustand store and IndexedDB immediately, and a debounced sync pushes the workspace to a Cloudflare Pages Functions API on D1, merged by record. LIFE Canvas, built on Excalidraw, stores drawings in R2 and runs live collaboration with one Durable Object per drawing. Optional Google connectors sync Calendar, Tasks, Contacts and Drive.",
      features: [
        "Local-first data with instant writes and background sync to Cloudflare D1",
        "Tasks with priorities, tags, recurring rules and daily rollover",
        "LIFE Canvas: Excalidraw drawings with element-level merge and live collaboration",
        "Expenses with budgets and in-browser receipt OCR",
        "Voice commands to add tasks and notes or navigate",
        "Google Calendar, Tasks, Contacts and Drive connectors, plus a weekly planning ritual with streaks",
        "Guest mode, Ctrl+K search, soft delete with restore, and an installable Android PWA",
      ],
      engineering:
        "IndexedDB is the source of truth, so the interface never waits on the network and the cloud catches up. Canvas drawings sync separately from the workspace so heavy drawings never slow everyday sync, and the backend sits behind one service interface, so the data layer can change without touching features.",
      future: "A desktop LIFE Canvas with a global hotkey and an always-on-top window.",
    },
  },
  {
    slug: "productoneshot",
    name: "ProductOneShot",
    kicker: "Product films from a URL",
    description:
      "Paste a product URL and a brief and get a 1080p product film built from real captures of the site, with every caption traced back to the site’s own copy.",
    period: "2026",
    role: "Creator",
    githubUrl: "https://github.com/deepanshuvermaa/productoneshot",
    tech: ["TypeScript", "React", "tRPC", "Express", "Drizzle ORM", "Playwright", "FFmpeg"],
    status: "In progress",
    tier: "lab",
    images: img("productoneshot-1", "productoneshot-2"),
    story: {
      origin:
        "Launching my own products meant making short product videos by hand. ProductOneShot builds them from the real site, so every frame shows the actual product and every caption is something the site really says.",
      solution:
        "A bounded Playwright crawler saves brand tokens, logos, headings, claims, CTAs and a map of interactive elements. A Director stage turns that evidence and the brief into a storyboard and shot plan, and FFmpeg composes screenshots and browser recordings into a 1920×1080, 30 fps film.",
      features: [
        "Hardened crawler limited to one origin and a crawl budget",
        "Brand and content extraction stored as versioned artifacts",
        "Director stage producing schema-validated scenes and shots",
        "Reference-aware pacing borrowed from a sample video",
        "FFmpeg renderer with focal-point camera moves, transitions and narration",
        "Text provenance file tracing every caption to the site’s copy",
        "Storyboard studio with scene reordering and direction input",
      ],
      engineering:
        "FFmpeg keeps rendering deterministic and testable locally, behind an interface so a richer renderer can slot in later. Every browser request from the crawler is intercepted and checked before it proceeds.",
      future: "Always-on capture and render workers and per-scene regeneration.",
    },
  },
  {
    slug: "21-day-build-sprint",
    name: "21-Day Build Sprint",
    kicker: "21 tools in 21 days",
    description:
      "One finished tool a day for 21 days in May 2026: AI helpers, rule-based infrastructure checkers, browser-only visual tools and a Chrome extension.",
    period: "May 2026",
    role: "Creator",
    githubUrl: "https://github.com/deepanshuvermaa/21-day-builds",
    tech: ["JavaScript", "Node.js", "Express", "Groq", "Cheerio", "Chrome Extensions", "GitHub Pages"],
    status: "Open source",
    tier: "lab",
    images: [],
    metrics: [{ value: "21", label: "tools shipped" }],
    story: {
      origin:
        "A constraint exercise: scope, build and ship one usable product every day, to get faster at the whole loop rather than one long project.",
      solution:
        "Four tracks: AI-assisted tools on one shared Express server, rule-based infrastructure and security checkers with no AI, browser-only visual and algorithm tools on GitHub Pages, and a Chrome extension. A showcase page links all 21.",
      features: [
        "Resume Scanner with ATS score, missing keywords and prioritised fixes",
        "Tab Graveyard, a Chrome extension that saves and restores closed tabs",
        "DNS Lookup over Cloudflare DNS-over-HTTPS, with bulk lookup",
        "Tech Stack Detector and HTTP Header Analyzer with an A+ to F grade",
        "Colour Palette Extractor with WCAG contrast checks and Tailwind export",
        "Database Schema Designer exporting PostgreSQL or MySQL DDL",
        "Rate Limiter Playground simulating token bucket, sliding and fixed windows",
      ],
      engineering:
        "Splitting tools into AI and no-AI tracks made it clear where a model is actually needed: header grading, DNS and stack detection are deterministic and work best as rules. Browser-only tools cost nothing to host and keep input on the device.",
      future: "A standalone deployment of the showcase.",
    },
  },
];

export const spotlightProjects = projects.filter((p) => p.tier === "spotlight");
export const listedProjects = projects.filter((p) => p.tier !== "spotlight");
