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
  readonly apkUrl?: string;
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
    subtitle: "Mobile-First Bilingual (Amharic / English) Reading Platform & Android App",
    date: "December 2026",
    role: "Sole Creator & Engineer",
    featured: true,
    summary:
      "A mobile-first bilingual (Amharic / English) reading and PDF-to-book publishing platform built with Flask, Neon PostgreSQL, Backblaze B2, GitHub Actions, and a native Flutter Android client (`com.nebab.nebab_mobile`). Combines a distraction-free editorial reader (Linen, Branna, and Ink paper surfaces), offline SQLite chapter caching, pre-generated audio narration, and an asynchronous OCR + Gemini/Groq structuring pipeline that converts uploaded PDFs into reviewable multi-chapter books.",
    liveUrl: "https://nbab.vercel.app/",
    repoUrl: "https://github.com/worku404/The-48-law-of-power",
    apkUrl: "https://github.com/worku404/nbab/releases/download/v0.1.0/Nebab-v0.1.0-arm64.apk",
    repoVisibility: "public",
    youtubeId: "kNjBRxdXgsQ",
    stack: [
      "Flask",
      "Python",
      "Flutter (Android)",
      "Dart",
      "SQLite (Offline Cache)",
      "flutter_secure_storage",
      "PostgreSQL (Neon)",
      "Backblaze B2",
      "Tesseract OCR",
      "Gemini API",
      "Groq API",
      "GitHub Actions",
      "Markdown + Bleach",
      "Pre-generated MP3 Audio",
      "Vercel",
      "pytest",
    ],
    highlights: [
      "Built a bilingual (`አማ / EN`) home dashboard, 12-per-page paginated library (`/books`) with 200 WPM reading-time estimates, and an editorial reader offering Linen, Branna, and Ink paper surfaces, adjustable text size (`A-` / `A+`), inline figures, and a collapsible chapter sidebar.",
      "Built a native Flutter Android client (`flutterApp/`, `com.nebab.nebab_mobile`) against `/api/mobile/v1/*` with signed Flask session cookies in `flutter_secure_storage`, account-scoped SQLite (`nebab_offline.db`, schema v5) for offline chapters and inline assets, ETag (`If-None-Match`) revalidation, local-first chapter editing, and direct-to-B2 PDF upload queuing.",
      "Engineered a direct-to-B2 PDF upload and async processing pipeline (`25 MB / 250 pages` limit): a GitHub Actions worker runs a 10-page TOC preflight, extracts text with Tesseract OCR fallback, structures 9,000-character chunks through Gemini/Groq, validates coverage against source text, and checkpoints each accepted segment for resumable retries.",
      "Built an author draft studio for chapter editing and cover updates alongside an admin moderation queue (`Approve & Publish` or structured rejection reasons) and HTTP Range streaming for pre-generated Amharic and English MP3 narration.",
    ],
    architectureNotes: [
      "Decouples web serving on Vercel (`api/index.py`) from long-running PDF extraction and OCR on GitHub Actions, sharing durable state in Neon PostgreSQL and private artifacts in Backblaze B2.",
      "The Flutter Android client talks only to the Flask origin (`API_BASE_URL`) and short-lived presigned upload URLs—never holding database, B2, GitHub, or AI credentials—while keeping reading progress local to the device.",
      "Auto-discovers file-based Markdown books via `BookService` alongside database-backed user uploads (`users`, `book_enrollments`, `book_likes`, `chapter_progress`, `chapter_likes`), with local SQLite fallback and isolated `pytest` suites.",
    ],
    screenshots: [],
    studyverseFeatures: [
      {
        darkSrc: "/images/projects/nbab/desktop-home.webp",
        lightSrc: "/images/projects/nbab/desktop-home-light.webp",
        alt: "Nebab desktop home dashboard showing continue-reading hero and recently opened books",
        label: "Home Dashboard",
        description:
          "Surfaces your active book in a continue-reading banner alongside recently opened books with live chapter progress bars, quick PDF upload access, and instant አማ / EN language switching.",
      },
      {
        darkSrc: "/images/projects/nbab/home-light-am.webp",
        lightSrc: "/images/projects/nbab/home-light-am.webp",
        alt: "Nebab desktop home dashboard in Amharic",
        label: "Amharic Interface",
        description:
          "Full UI localization across navigation, reading progress, book titles, and author metadata—allowing readers to browse and resume books completely in Amharic or English.",
      },
      {
        darkSrc: "/images/projects/nbab/mobile-books.webp",
        lightSrc: "/images/projects/nbab/mobile-books-light.webp",
        alt: "Nebab mobile book library with search and progress filters",
        label: "Paginated Library",
        description:
          "Browse the catalog with title/author search, All and Reading filters, cover thumbnails, 200 words-per-minute reading-time estimates, enrolled reader counts, and book likes.",
      },
      {
        darkSrc: "/images/projects/nbab/mobile-book.webp",
        lightSrc: "/images/projects/nbab/mobile-book-light.webp",
        alt: "Nebab mobile book overview page showing reading time, chapters, and progress",
        label: "Book Overview & Enrollment",
        description:
          "Displays language availability, estimated reading time, chapter count, enrolled readers, likes, and a single contextual action to start or continue reading.",
      },
      {
        darkSrc: "/images/projects/nbab/mobile-reader-amharic.webp",
        lightSrc: "/images/projects/nbab/mobile-reader-amharic-light.webp",
        alt: "Nebab mobile Amharic editorial reader with TIP callout and bottom like/share controls",
        label: "Mobile Reader & Sidebar",
        description:
          "Distraction-free Ethiopic typography with sanitized Markdown rendering, TIP callouts, and bottom like/share controls, paired with a searchable chapter sidebar showing completion checkmarks.",
        mobileSrc: "/images/projects/nbab/mobile-reader-sidebar.webp",
        mobileLightSrc: "/images/projects/nbab/mobile-reader-sidebar-light.webp",
        mobileAlt: "Nebab collapsible chapter navigation sidebar with completion checkmarks",
      },
      {
        darkSrc: "/images/projects/nbab/desktop-reader-ink.webp",
        lightSrc: "/images/projects/nbab/desktop-reader-linen.webp",
        alt: "Nebab desktop reader showing Linen and Ink paper surfaces with inline figure",
        label: "Paper Surfaces: Linen & Ink",
        description:
          "Switch between crisp Linen and dark Ink paper surfaces, adjust typography scale (A- / A+), and view inline diagrams embedded directly inside chapters.",
      },
      {
        darkSrc: "/images/projects/nbab/desktop-reader-branna.webp",
        lightSrc: "/images/projects/nbab/desktop-reader-branna.webp",
        alt: "Nebab desktop reader in Branna warm parchment mode",
        label: "Branna Parchment Surface",
        description:
          "Warm parchment surface inspired by traditional Ethiopian manuscripts (ብራና), balancing low-glare contrast for long reading sessions.",
      },
      {
        darkSrc: "/images/projects/nbab/desktop-pdf-pipeline.webp",
        lightSrc: "/images/projects/nbab/desktop-pdf-pipeline-light.webp",
        alt: "Nebab live PDF-to-book processing pipeline showing stage progress and extracted chapters",
        label: "PDF Upload & Live Pipeline",
        description:
          "Upload PDFs up to 25 MB / 250 pages directly to private Backblaze B2 storage and track each processing stage live—upload, worker setup, contents extraction, OCR, and saved sections.",
        mobileSrc: "/images/projects/nbab/mobile-upload-pdf.webp",
        mobileLightSrc: "/images/projects/nbab/mobile-upload-pdf-light.webp",
        mobileAlt: "Nebab mobile PDF upload page showing quota, file size, and page limits",
      },
      {
        darkSrc: "/images/projects/nbab/desktop-draft-editor.webp",
        lightSrc: "/images/projects/nbab/desktop-draft-editor-light.webp",
        alt: "Nebab book draft editor and publishing studio",
        label: "Draft Editor & Publishing Studio",
        description:
          "Authors review extracted chapters in a rich-text editor with live word counts, edit metadata or cover art, and submit private drafts for public review.",
      },
      {
        darkSrc: "/images/projects/nbab/desktop-admin-review.webp",
        lightSrc: "/images/projects/nbab/desktop-admin-review.webp",
        alt: "Nebab admin moderation queue for pending public book reviews",
        label: "Admin Moderation Queue",
        description:
          "Submitted drafts enter an admin review queue with chapter preview, inline editing, one-click Approve & Publish, or structured rejection reasons (OCR formatting, chapter order, metadata, duplicate).",
      },
      {
        darkSrc: "/images/projects/nbab/mobile-voice.webp",
        lightSrc: "/images/projects/nbab/mobile-voice.webp",
        alt: "Nebab mobile reader with active audio narration controls",
        label: "Pre-Generated Audio Narration",
        description:
          "Streams static Amharic and English MP3 narration via HTTP Range requests with immutable 1-year Cache-Control headers—eliminating runtime TTS latency on mobile.",
      },
      {
        darkSrc: "/images/projects/nbab/nebab-processing-architecture-dark.svg",
        lightSrc: "/images/projects/nbab/nebab-processing-architecture.svg",
        alt: "Nebab system architecture diagram showing browser, Vercel Flask, Neon PostgreSQL, Backblaze B2, GitHub Actions, and Gemini API",
        label: "PDF Processing Architecture",
        description:
          "The browser uploads PDFs directly to Backblaze B2 while Flask on Vercel records job metadata in Neon PostgreSQL and dispatches a GitHub Actions worker for Tesseract OCR and Gemini chapter structuring.",
      },
      {
        darkSrc: "/images/projects/nbab/nebab-chunk-recovery-dark.svg",
        lightSrc: "/images/projects/nbab/nebab-chunk-recovery.svg",
        alt: "Nebab resumable chapter structuring and checkpoint recovery flow",
        label: "Resumable Chunk Pipeline",
        description:
          "Extracted text is split into sequential 9,000-character chunks, structured with chapter context, validated against the raw source chunk, and checkpointed so failed jobs resume from the last accepted segment.",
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
