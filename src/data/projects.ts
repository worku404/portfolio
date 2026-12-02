export interface ProjectMedia {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
}

/** Feature block for the StudyVerse editorial gallery */
export interface StudyVerseFeatureData {
  readonly darkSrc: string;
  readonly lightSrc: string;
  readonly alt: string;
  readonly label: string;
  readonly description: string;
  readonly mobileSrc?: string;
  readonly mobileLightSrc?: string;
  readonly mobileAlt?: string;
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
  readonly studyverseFeatures?: readonly StudyVerseFeatureData[];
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
    ],
    studyverseFeatures: [
      {
        darkSrc: "/images/projects/studyverse/homepage.webp",
        lightSrc: "/images/projects/studyverse/homepage-light.webp",
        alt: "StudyVerse learner dashboard",
        label: "Personalized Dashboard",
        description:
          "Shows your 4 most recently studied courses, best-matched recommended enrollments, in-progress goals due today, and your 5 most recent notes — all updated in real time.",
        mobileSrc: "/images/projects/studyverse/mobile-home.webp",
        mobileLightSrc: "/images/projects/studyverse/mobile-home-light.webp",
        mobileAlt: "StudyVerse learner dashboard on mobile",
      },
      {
        darkSrc: "/images/projects/studyverse/learningdashboard.webp",
        lightSrc: "/images/projects/studyverse/learningdashboard-light.webp",
        alt: "StudyVerse lesson workspace with inline AI and note capture",
        label: "Smart Learning Workspace",
        description:
          "Instant inline Ask AI pops up when you hover any difficult concept, explaining it right in front of the page. Highlight any passage to capture it as a note with one click — saved and organized automatically.",
        mobileSrc: "/images/projects/studyverse/mobile-learning.webp",
        mobileLightSrc:
          "/images/projects/studyverse/mobile-learning-light.webp",
        mobileAlt: "StudyVerse lesson workspace on mobile",
      },
      {
        darkSrc: "/images/projects/studyverse/learningpagecodeexcution.webp",
        lightSrc:
          "/images/projects/studyverse/learningpagecodeexcution-light.webp",
        alt: "StudyVerse learning page with code execution panel",
        label: "Sandboxed Code Execution",
        description:
          "Piston-powered sandboxed execution for Python, JavaScript, C++, and Java — scoped and isolated per run. Stream YouTube or locally uploaded video, view PDFs and images inline, and track your exact cumulative study time automatically.",
      },
      {
        darkSrc: "/images/projects/studyverse/notes.webp",
        lightSrc: "/images/projects/studyverse/notes-light.webp",
        alt: "StudyVerse notes editor",
        label: "Agentic Note Editor",
        description:
          "Quill-based rich editor with inline Ask AI, H1–H6 headings, bullets, and ordered lists. Supports agentic note-writing assistance, automatic save mode, and read-only published date — so your notes are never lost.",
      },
      {
        darkSrc: "/images/projects/studyverse/dedicated-ai.webp",
        lightSrc: "/images/projects/studyverse/dedicated-ai-light.webp",
        alt: "StudyVerse standalone AI assistant page",
        label: "Dedicated AI Assistant",
        description:
          "Full-screen AI study companion with rich-text formatted responses, persistent multi-turn chat history across sessions, model selection, and embedded video lecture suggestions tailored to your question.",
      },
      {
        darkSrc: "/images/projects/studyverse/goal-creation.webp",
        lightSrc: "/images/projects/studyverse/goal-creation-light.webp",
        alt: "StudyVerse AI goal creation flow",
        label: "AI Goal Creation",
        description:
          "AI analyzes your past 7-day learning habits — most effective day, peak study hours, and enrolled courses — to suggest the right goal, time, and schedule. Manual creation also supported. Once created, it auto-tracks study time for that course and sends a congratulatory push notification the moment you hit your target.",
      },
      {
        darkSrc: "/images/projects/studyverse/courses.webp",
        lightSrc: "/images/projects/studyverse/courses-light.webp",
        alt: "StudyVerse paginated course catalog",
        label: "Course Catalog",
        description:
          "Paginated course listings with enrollment counts, difficulty level, instructor profile, category filters, and full-text search — so students find exactly what they need without scrolling through noise.",
      },
      {
        darkSrc: "/images/projects/studyverse/weekly-progress.webp",
        lightSrc: "/images/projects/studyverse/weekly-progress-light.webp",
        alt: "StudyVerse weekly progress analytics",
        label: "Progress Analytics",
        description:
          "Visual dashboards for daily, weekly, and monthly study hours, most productive day of the week, and top-enrolled courses — giving students a clear picture of how their effort compounds over time.",
        mobileSrc: "/images/projects/studyverse/mobile-weekly.webp",
        mobileLightSrc:
          "/images/projects/studyverse/mobile-weekly-progress-light.webp",
        mobileAlt: "StudyVerse weekly progress on mobile",
      },
      {
        darkSrc: "/images/projects/studyverse/monthly-progress.webp",
        lightSrc: "/images/projects/studyverse/monthly-progress-light.webp",
        alt: "StudyVerse monthly progress analytics",
        label: "Monthly Trends",
        description:
          "Month-by-month study hour totals with heatmap-style breakdowns, top-course rankings, and productive-day highlights — allowing long-term goal review and habit calibration.",
      },
      {
        darkSrc: "/images/projects/studyverse/settings-lang-certificat.webp",
        lightSrc: "/images/projects/studyverse/settings-lang-cert-light.webp",
        alt: "StudyVerse settings showing language selection and certificate",
        label: "Localization & Certificates",
        description:
          "Platform-wide Amharic, Afaan Oromoo, and English language support. Automatically generates a certificate on course completion. Telegram bot integration delivers daily goal reminders and progress updates to your phone.",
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
    slug: "nbab",
    title: "Reading Platform (ንባብ)",
    subtitle: "Mobile-First Bilingual (Amharic / English) Reading Platform",
    date: "November 2026",
    role: "Sole Creator & Engineer",
    featured: true,
    summary:
      "A mobile-first bilingual (Amharic / English) reading platform built with Flask and Neon PostgreSQL. Hosts multiple curated books with Markdown rendering, 200 WPM reading-time estimation, chapter progress tracking, book and chapter likes, and pre-generated audio narration.",
    liveUrl: "https://nbab.vercel.app/",
    repoUrl: "https://github.com/worku404/The-48-law-of-power",
    repoVisibility: "public",
    stack: [
      "Flask",
      "Python",
      "PostgreSQL (Neon)",
      "SQLite",
      "Markdown + Bleach",
      "Pre-generated MP3 Audio",
      "GitHub Actions",
      "Vercel",
      "pytest",
    ],
    highlights: [
      "Built a home dashboard surfacing up to 4 recently read books with chapter progress and up to 6 recommended books ranked by likes, enrollments, and reading time, alongside a 12-per-page paginated library (`/books`) with 200 WPM reading-time estimates.",
      "Engineered the distraction-free Lapis Court reader (`/books/<slug>/read`) with light/dark themes, bilingual `አማ / EN` switching, collapsible chapter sidebar, Markdown + `bleach` sanitization, GitHub-style callouts, and 30-day persistent sessions.",
      "Streamed pre-generated Amharic and English MP3 narration via HTTP Range requests with immutable 1-year `Cache-Control` headers, generated offline by a scheduled GitHub Actions Gemini audio workflow (`generate_audio_gemini.py`).",
    ],
    architectureNotes: [
      "Auto-discovers file-based Markdown books via `BookService` (`books/<Book Name>/am/` & `en/`) with word-count/WPM calculation and optional 420px WebP static covers, backed by Neon PostgreSQL (`users`, `book_enrollments`, `book_likes`, `chapter_progress`, `chapter_likes`) with automated schema migrations.",
      "Deployed on Vercel serverless (`api/index.py` + `vercel.json`) with local SQLite fallback for development and isolated `pytest` unit/integration suites.",
    ],
    screenshots: [],
    studyverseFeatures: [
      {
        darkSrc: "/images/projects/nbab/mobile-home.webp",
        lightSrc: "/images/projects/nbab/mobile-home-light.webp",
        alt: "Nebab home dashboard showing recently read and recommended books",
        label: "Home Dashboard",
        description:
          "Surfaces up to 4 recently read books with live chapter progress alongside up to 6 recommended titles ranked by likes, enrollments, and reading time. Guests can read every book without signing in.",
      },
      {
        darkSrc: "/images/projects/nbab/mobile-books.webp",
        lightSrc: "/images/projects/nbab/mobile-books-light.webp",
        alt: "Nebab paginated book library",
        label: "Paginated Library",
        description:
          "Browse the full catalog at 12 books per page with cover thumbnails, 200 words-per-minute reading-time estimates, total enrolled readers, and book-level like counts.",
      },
      {
        darkSrc: "/images/projects/nbab/mobile-book.webp",
        lightSrc: "/images/projects/nbab/mobile-book-light.webp",
        alt: "Nebab book overview page with table of contents and enrollment action",
        label: "Book Overview & Enrollment",
        description:
          "Displays full book metadata, available languages, a structured table of contents, a book-level like toggle, and a single contextual action—Continue, Start Reading, or guest reading.",
      },
      {
        darkSrc: "/images/projects/nbab/mobile-reading.webp",
        lightSrc: "/images/projects/nbab/mobile-reading-light.webp",
        alt: "Nebab distraction-free Amharic editorial reader",
        label: "Editorial Reader",
        description:
          "The Lapis Court reading view pairs Ethiopic typography with light and dark themes, sanitized Markdown rendering, GitHub-style callout blocks, and interactive concept-check disclosures.",
      },
      {
        darkSrc: "/images/projects/nbab/mobile-reading-sidebar.webp",
        lightSrc: "/images/projects/nbab/mobile-reading-sidebar-light.webp",
        alt: "Nebab collapsible chapter navigation sidebar",
        label: "Chapter Navigation & Progress",
        description:
          "A collapsible chapter sidebar lets readers jump across sections, while bottom-of-chapter controls record completion via scroll and reading-timer tracking and offer native Web Share or clipboard sharing.",
        mobileSrc: "/images/projects/nbab/mobile-reading-bottom.webp",
        mobileLightSrc: "/images/projects/nbab/mobile-reading-bottom-light.webp",
        mobileAlt: "Nebab chapter completion and sharing controls",
      },
      {
        darkSrc: "/images/projects/nbab/mobile-english.webp",
        lightSrc: "/images/projects/nbab/mobile-english-light.webp",
        alt: "Nebab reader switched to English edition",
        label: "Bilingual Switching",
        description:
          "An instant አማ / EN toggle switches between Amharic and English editions directly inside the reader without losing your place.",
      },
      {
        darkSrc: "/images/projects/nbab/reading-voice.webp",
        lightSrc: "/images/projects/nbab/reading-voice-light.webp",
        alt: "Nebab reader with pre-generated audio narration player on desktop",
        label: "Pre-Generated Audio Narration",
        description:
          "Streams static Amharic and English MP3 narration via HTTP Range requests with immutable 1-year Cache-Control headers—eliminating runtime TTS latency across both desktop and mobile.",
        mobileSrc: "/images/projects/nbab/mobile-voice.webp",
        mobileLightSrc: "/images/projects/nbab/mobile-voice-light.webp",
        mobileAlt: "Nebab audio narration player on mobile",
      },
    ],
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
