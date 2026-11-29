export interface ProjectMedia {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
}

export interface ProjectItem {
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly date: string;
  readonly role: string;
  readonly featured: boolean;
  readonly summary: string;
  readonly liveUrl?: string;
  readonly repoUrl?: string;
  readonly repoVisibility: "public" | "private";
  readonly youtubeId?: string;
  readonly stack: readonly string[];
  readonly highlights: readonly string[];
  readonly architectureNotes: readonly string[];
  readonly screenshots: readonly ProjectMedia[];
}

export const projects: readonly ProjectItem[] = [
  {
    slug: "studyverse",
    title: "StudyVerse",
    subtitle: "AI-Powered E-Learning Platform",
    date: "November 2026",
    role: "Sole Architect & Full-Stack Engineer",
    featured: true,
    summary:
      "A 10-app Django learning management platform combining an instructor CMS, real-time Channels course chat, a streaming Gemini study assistant with inline text-selection explanations, sandboxed multi-language code execution (Piston), Chapa webhook payments, and Web Push / Telegram notifications—containerized as an 8-service Docker Compose stack behind Nginx.",
    liveUrl: "https://studyverse.pro.et",
    repoVisibility: "private",
    youtubeId: "5erZg9-NdQ8",
    stack: [
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "Redis",
      "Channels / Daphne",
      "Celery & Beat",
      "Docker Compose",
      "Nginx & uWSGI",
      "Piston Sandbox",
      "Gemini API",
      "Chapa Payments",
      "Telegram Bot API",
    ],
    highlights: [
      "Architected 10 modular Django apps covering catalog, instructor CMS, enrollment, progress tracking, personal tagged notes, analytics, and localized ETB checkout.",
      "Built real-time features over Django Channels & Redis: course chat rooms, live WebSocket alerts, VAPID Web Push, and a streaming SSE Gemini study assistant that generates quizzes, summaries, and inline selection explanations.",
      "Integrated Chapa payments with HMAC-SHA256 webhook verification for instant enrollment activation and embedded Piston for sandboxed Python, JavaScript, C++, and Java execution.",
      "Deployed an 8-service Docker Compose topology (Nginx, uWSGI, Daphne, PostgreSQL, Redis, Celery Worker, Celery Beat, Telegram Poller) with multi-language support (English, Amharic, Afaan Oromoo).",
    ],
    architectureNotes: [
      "Nginx terminates HTTP/HTTPS and routes synchronous traffic to uWSGI while proxying `/ws/` upgrades directly to Daphne ASGI.",
      "Celery Beat drives scheduled reminders (such as daily 7:00 AM study nudges) while Celery workers handle asynchronous push and email delivery.",
      "A standalone Telegram poller connects to the shared PostgreSQL instance so learners receive study notifications across web and mobile messaging.",
    ],
    screenshots: [
      {
        src: "/images/projects/studyverse/landingpage.webp",
        alt: "StudyVerse public landing page and mobile preview",
        caption: "Public storefront introducing AI-assisted interactive courses.",
      },
      {
        src: "/images/projects/studyverse/homepage.webp",
        alt: "StudyVerse learner dashboard showing progress ring and enrolled courses",
        caption: "Authenticated learner dashboard with course completion telemetry and study streaks.",
      },
      {
        src: "/images/projects/studyverse/learningdashboard.webp",
        alt: "StudyVerse lesson view with Study AI sidebar explaining selected text",
        caption: "Lesson reader with inline text-selection AI popover (`Study AI`).",
      },
    ],
  },
  {
    slug: "bunavision",
    title: "BunaVision",
    subtitle: "AI Green Coffee Defect Screening Platform",
    date: "October 2026",
    role: "Backend Engineer (Team of 5 · AWS SBG Hackathon Top 5 Finalist)",
    featured: true,
    summary:
      "A decoupled three-service computer-vision platform where Ethiopian coffee producers, cooperatives, and exporters upload green coffee bean photos and receive automated defect detection (Full Black, Partial Black, Coffee Husk) with counts, confidence scores, annotated imagery, and bilingual English/Amharic Gemini advisory summaries.",
    liveUrl: "https://buna-vision.vercel.app/",
    repoUrl: "https://github.com/worku404/BunaVision",
    repoVisibility: "public",
    youtubeId: "df5U-16h1-U",
    stack: [
      "FastAPI",
      "Python",
      "PostgreSQL",
      "AWS S3",
      "YOLOv8 / ONNX Runtime",
      "Gemini API",
      "OpenAPI",
      "Docker Compose",
      "React",
      "TypeScript",
    ],
    highlights: [
      "Designed and built the FastAPI backend: authenticated user isolation, strict upload validation, S3 image storage, persistent PostgreSQL assessment history, and Gemini bilingual report synthesis.",
      "Defined contract-first OpenAPI specifications separating the React frontend, FastAPI core API, and YOLOv8 inference service so all five engineers could build and deploy in parallel.",
      "Selected among the Top 5 finalist teams out of 50+ participating teams at the AWS Student Builder Group AASTU 2026 Hackathon.",
    ],
    architectureNotes: [
      "Three independent services communicate over documented HTTP/OpenAPI contracts, keeping computer vision weights isolated from auth and business persistence.",
      "Every assessment stores original image keys, bounding-box defect counts, confidence values, and generated ECX-aligned decision-support notes.",
    ],
    screenshots: [
      {
        src: "/images/projects/bunavision/home.webp",
        alt: "BunaVision overview page with optical defect localization preview",
        caption: "Landing interface presenting optical pre-roast inspection for Ethiopian washing stations.",
      },
      {
        src: "/images/projects/bunavision/bunaanalyse.webp",
        alt: "BunaVision upload and photography protocol screen",
        caption: "Sample upload workflow with flat-tray photography validation guidance.",
      },
      {
        src: "/images/projects/bunavision/analysed-coffee.webp",
        alt: "Annotated green coffee beans showing Partial Black, Full Black, and Coffee Husk detections",
        caption: "Model output highlighting Partial Black, Full Black, and Coffee Husk defects with confidence scores.",
      },
    ],
  },
  {
    slug: "medfinder",
    title: "MedFinder",
    subtitle: "Pharmacy Discovery & Live Pharmacist Consultation Platform",
    date: "August 2026",
    role: "Lead Backend Engineer (INSA Summer Camp · Team of 3)",
    featured: true,
    summary:
      "A geospatial medicine discovery and real-time pharmacist consultation platform built during the INSA Cyber Talent Summer Camp. Owned the entire backend architecture: PostGIS distance ranking, PostgreSQL trigram fuzzy search, JWT/RBAC multi-tenant pharmacy onboarding, stock freshness verification, and bidirectional WebSocket chat.",
    repoUrl: "https://github.com/worku404/MedFinder",
    repoVisibility: "public",
    stack: [
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "PostGIS",
      "pg_trgm",
      "Django Channels",
      "Daphne",
      "Celery",
      "Redis",
      "SimpleJWT",
      "React & Vite",
      "Leaflet",
      "Docker Compose",
    ],
    highlights: [
      "Owned 100% of backend design and implementation: PostGIS `PointField(geography=True)` distance sorting combined with GIN `pg_trgm` trigram similarity so misspelled medicine names still match accurately.",
      "Implemented multi-role JWT auth with automatic refresh-token rotation and blacklisting across customers, pharmacy owners, staff pharmacists, and admin verifiers.",
      "Built room-scoped WebSocket consultations on Channels/Daphne plus Celery async email/notification dispatch and stock-freshness indicators (`Fresh <= 12h`, `Aging <= 48h`, `Stale > 48h`).",
    ],
    architectureNotes: [
      "5-container Docker stack: React proxy frontend (`:5173`), Django/Daphne ASGI backend (`:8000`), Celery worker, Redis broker/channel layer, and PostGIS 17 (`postgis:17-3.5-alpine`).",
      "Eager relational loading (`select_related` / `prefetch_related`) prevents N+1 queries on pharmacy stock searches.",
    ],
    screenshots: [
      {
        src: "/images/projects/medfinder/home-page.webp",
        alt: "MedFinder landing page and mobile medicine card",
        caption: "Responsive discovery UI pairing fuzzy medicine search with live stock indicators.",
      },
      {
        src: "/images/projects/medfinder/pharmacy-page.webp",
        alt: "MedFinder pharmacy detail view with Addis Ababa Leaflet route map",
        caption: "Geospatial pharmacy profile calculating distance and turn-by-turn routes across Addis Ababa.",
      },
      {
        src: "/images/projects/medfinder/customer-to-pharmacist-chat.webp",
        alt: "Real-time patient-to-pharmacist WebSocket chat with prescription photo attachment",
        caption: "Live patient–pharmacist consultation thread supporting prescription image verification.",
      },
    ],
  },
  {
    slug: "48-laws-reader",
    title: "48ቱ የሥልጣን ሕጎች (Amharic Editorial Reader)",
    subtitle: "Bilingual Editorial Reader with Pre-Generated Audio Narration",
    date: "November 2026",
    role: "Sole Creator & Engineer",
    featured: true,
    summary:
      "An editorial reading platform presenting The 48 Laws of Power in Amharic with Ethiopic typography, warm-parchment/charcoal reading modes, PostgreSQL/Neon authenticated per-user likes and reading progress, and pre-generated Amharic and English TTS audio narration with zero runtime generation latency.",
    liveUrl: "https://the-48-law-of-power.vercel.app/?law=1",
    repoUrl: "https://github.com/worku404/The-48-law-of-power",
    repoVisibility: "public",
    stack: [
      "Flask",
      "Python",
      "PostgreSQL (Neon)",
      "SQLite",
      "Pre-generated TTS Audio",
      "AJAX SPA Navigation",
      "Azure App Service",
      "Vercel",
      "pytest",
    ],
    highlights: [
      "Engineered smooth single-page AJAX chapter transitions while preserving deep-link browser history (`?law=1`).",
      "Built thread-safe user-authenticated likes and reading progress backed by Neon PostgreSQL (`users`, `user_progress`, `section_likes`, `user_likes`).",
      "Pre-generated content-hashed Amharic and English audio tracks cached locally for instant playback without runtime API bottlenecks, backed by automated `pytest` suites.",
    ],
    architectureNotes: [
      "Dual-runtime deployment readiness supporting Vercel serverless entrypoints and Gunicorn on Azure App Service.",
      "Designed for expansion into a broader multi-book Amharic reading platform.",
    ],
    screenshots: [],
  },
  {
    slug: "my-shop",
    title: "My Shop",
    subtitle: "Localized Django E-Commerce & Recommendation Platform",
    date: "March 2026",
    role: "Sole Full-Stack Engineer",
    featured: false,
    summary:
      "A multilingual Django commerce platform (`en`, `es`, `am`) featuring session carts, coupon validation, weight-based shipping tiers, Stripe Checkout with webhook verification, Celery-emailed PDF invoices (WeasyPrint), and a Redis co-purchase product recommender.",
    repoUrl: "https://github.com/worku404/Online-Shop",
    repoVisibility: "public",
    stack: [
      "Django",
      "Celery",
      "Redis",
      "Stripe API",
      "WeasyPrint",
      "django-parler",
      "django-rosetta",
    ],
    highlights: [
      "Implemented end-to-end Stripe Checkout with signature-verified webhooks triggering asynchronous WeasyPrint PDF invoice emails via Celery.",
      "Built a Redis co-purchase scoring recommender and full storefront localization across English, Spanish, and Amharic.",
    ],
    architectureNotes: [
      "Strict separation between checkout state, webhook confirmation, and async invoice dispatch prevents user-facing timeouts.",
    ],
    screenshots: [
      {
        src: "/images/projects/myshop/home-page.webp",
        alt: "My Shop localized product storefront",
        caption: "Localized storefront with English, Spanish, and Amharic switcher.",
      },
      {
        src: "/images/projects/myshop/checkout-flow.webp",
        alt: "My Shop checkout screen showing coupon discount and shipping calculation",
        caption: "Checkout view applying percentage coupons and dynamic shipping.",
      },
      {
        src: "/images/projects/myshop/admin-order-detail.webp",
        alt: "My Shop product detail page for Ethiopian Coffee",
        caption: "Product detail and cart workflow.",
      },
    ],
  },
  {
    slug: "gold-blog",
    title: "Gold Blog",
    subtitle: "Django Publishing Platform with Gemini AI Sidebar",
    date: "February 2026",
    role: "Sole Full-Stack Engineer",
    featured: false,
    summary:
      "A full-featured Django publishing platform featuring draft/publish workflows, PostgreSQL trigram fuzzy search (`TrigramSimilarity`), tag-based related posts, AJAX likes, RSS feeds, Google OAuth2 login, and an integrated session-aware Gemini AI reading assistant.",
    repoUrl: "https://github.com/worku404/django-blog-platform",
    repoVisibility: "public",
    stack: [
      "Django",
      "PostgreSQL (`pg_trgm`)",
      "Gemini API",
      "Google OAuth2",
      "Markdown",
      "AJAX",
      "WhiteNoise",
    ],
    highlights: [
      "Combined typo-tolerant PostgreSQL `TrigramSimilarity` search with tag-overlap post recommendations and an RSS feed.",
      "Integrated a sidebar Gemini AI assistant with multi-key rotation and session conversation context.",
    ],
    architectureNotes: [
      "Uses `django-taggit` and `social-auth-app-django` with WhiteNoise static serving for zero-hassle Gunicorn deployment.",
    ],
    screenshots: [
      {
        src: "/images/projects/goldblog/preview.webp",
        alt: "Gold Blog interface with AI assistant sidebar and article cards",
        caption: "Dark-mode blog dashboard pairing tagged technical articles with an inline Gemini chat sidebar.",
      },
    ],
  },
  {
    slug: "w-mark",
    title: "W-Mark (Gold Bookmarks)",
    subtitle: "Social Image Bookmarking & Activity Feed App",
    date: "February 2026",
    role: "Sole Full-Stack Engineer",
    featured: false,
    summary:
      "A Django social bookmarking platform featuring a browser bookmarklet for saving external images, Google OAuth2 authentication, thumbnail generation, user following, and an activity stream tracking user interactions.",
    repoUrl: "https://github.com/worku404/W-Mark",
    repoVisibility: "public",
    stack: ["Django", "Python", "Google OAuth2", "JavaScript Bookmarklet", "SQLite"],
    highlights: [
      "Built a custom drag-and-drop JavaScript bookmarklet to capture images directly from external pages.",
      "Implemented generic-relation activity streams (`actions`) and popularity sorting.",
    ],
    architectureNotes: [
      "Modular separation across `account`, `images`, and `actions` Django apps.",
    ],
    screenshots: [
      {
        src: "/images/projects/wmark/preview.webp",
        alt: "W-Mark dashboard showing bookmarked image activity stream and bookmarklet",
        caption: "Dashboard activity stream and bookmarklet launcher.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
