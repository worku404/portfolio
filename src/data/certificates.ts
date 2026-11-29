export interface CertificateItem {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly date: string;
  readonly duration?: string;
  readonly featured: boolean;
  readonly note: string;
  readonly learned: readonly string[];
  readonly fileUrl?: string;
  readonly badgeImage?: string;
  readonly isPlaceholder?: boolean;
}

export const certificates: readonly CertificateItem[] = [
  {
    id: "aws-sbg-bunavision",
    title: "Certificate of Finalist — Top 5 (Team BunaVision)",
    issuer: "AWS Student Builder Group · AASTU",
    date: "October 31, 2026",
    featured: true,
    note: "Earned by placing in the Top 5 out of 50+ competing teams at the AWS SBG AASTU 2026 Hackathon (Oct 15–31, 2026). As backend engineer on a team of five, I designed the FastAPI service, user-isolated S3 uploads, PostgreSQL assessment history, and OpenAPI service contracts.",
    learned: [
      "Decoupling computer-vision inference, API orchestration, and frontend behind clear OpenAPI contracts lets five engineers ship without blocking each other.",
      "Technical elegance alone does not win judges—articulating end-user workflows and concrete economic value for Ethiopian coffee exporters is equally decisive.",
    ],
    fileUrl: "/certificates/aws-sbg-bunavision-finalist.pdf",
  },
  {
    id: "aastu-freshman-gpa",
    title: "AASTU Freshman Academic Excellence — 3.96 / 4.00 GPA",
    issuer: "Addis Ababa Science and Technology University",
    date: "2024",
    featured: true,
    note: "Achieved a 3.96 / 4.00 GPA in both consecutive freshman semesters to qualify for Software Engineering at AASTU, building on scoring 510 / 600 (top ~1,000 nationally out of 400,000+ students) on the national university entrance exam.",
    learned: [
      "Consistent daily deep work scales seamlessly from competitive entrance exams to university-level engineering foundations.",
      "Strong mathematics and systems fundamentals made picking up algorithms, databases, and backend architecture far faster.",
    ],
    badgeImage: "/images/certificates/gpa-certificate.svg",
    isPlaceholder: true,
  },
  {
    id: "udacity-ai-fundamentals",
    title: "Artificial Intelligence Fundamentals (Nanodegree)",
    issuer: "Udacity",
    date: "February 12, 2025",
    featured: true,
    note: "Completed the Udacity Nanodegree program covering core AI concepts, machine learning workflows, and ethical model deployment.",
    learned: [
      "Clarified the boundary between deterministic software engineering and probabilistic model inference.",
      "Established early grounding in supervised learning, evaluation metrics, and practical prompt/API integration.",
    ],
    fileUrl: "/certificates/udacity-ai-fundamentals.pdf",
  },
  {
    id: "oreilly-software-architecture",
    title: "Software Architecture Basics",
    issuer: "O'Reilly Media",
    date: "November 15, 2025",
    duration: "13h 16m",
    featured: true,
    note: "Completed the O'Reilly Media architecture curriculum focused on modularity, trade-off analysis, and scaling distributed systems.",
    learned: [
      "Evaluating architectural characteristics (availability, deployability, modularity) instead of following hype.",
      "Informed how I structured StudyVerse's 8-service stack and BunaVision's decoupled OpenAPI services.",
    ],
    fileUrl: "/certificates/oreilly-software-architecture-basics.pdf",
    badgeImage: "/images/certificates/oreilly-software-architecture.webp",
  },
  {
    id: "oreilly-django-guide",
    title: "Django Web Framework Guide",
    issuer: "Packt / O'Reilly",
    date: "November 11, 2025",
    duration: "13h 47m",
    featured: true,
    note: "Formalized my production Django knowledge alongside reading Antonio Melé's 'Django 5 by Example' and shipping real multi-app platforms.",
    learned: [
      "Clean Django app boundaries, ORM query optimization, signals vs explicit service layers, and authentication pipelines.",
      "Applied directly to StudyVerse, MedFinder, My Shop, and Gold Blog.",
    ],
    fileUrl: "/certificates/oreilly-django-web-framework-guide.pdf",
    badgeImage: "/images/certificates/oreilly-django-web-framework.webp",
  },
  {
    id: "oreilly-algorithms",
    title: "Algorithms Lecture Series",
    issuer: "Pearson / O'Reilly",
    date: "November 4, 2025",
    duration: "28h 18m",
    featured: false,
    note: "Deep-dive 28-hour lecture series strengthening asymptotic analysis, graph traversal, dynamic programming, and core data structures.",
    learned: [
      "Reasoning about time/space budgets before writing database queries or search indexing logic.",
    ],
    fileUrl: "/certificates/oreilly-algorithms-lecture-series.pdf",
    badgeImage: "/images/certificates/oreilly-algorithms.webp",
  },
  {
    id: "oreilly-pytorch",
    title: "PyTorch for Deep Learning",
    issuer: "Packt / O'Reilly",
    date: "November 20, 2025",
    duration: "12h 32m",
    featured: false,
    note: "Hands-on study of tensors, autograd, neural network layers, and training loops in PyTorch.",
    learned: [
      "Understanding how vision models like YOLOv8 actually run inference and what latency/memory trade-offs exist behind an API endpoint.",
    ],
    fileUrl: "/certificates/oreilly-pytorch-deep-learning.pdf",
  },
  {
    id: "oreilly-ml-summit-2025",
    title: "ML Summit 2025",
    issuer: "Packt / O'Reilly",
    date: "December 1, 2025",
    duration: "17h 52m",
    featured: false,
    note: "Attended 17+ hours of engineering sessions on production ML systems, evaluation pipelines, and applied LLM tooling.",
    learned: [
      "Practical patterns for observability, evals, and guarding AI-powered features in production backends.",
    ],
    fileUrl: "/certificates/oreilly-ml-summit-2025.pdf",
    badgeImage: "/images/certificates/oreilly-ml-summit-2025.webp",
  },
  {
    id: "oreilly-learning-sql",
    title: "Learning SQL",
    issuer: "Pearson / O'Reilly",
    date: "December 2, 2025",
    duration: "2h 44m",
    featured: false,
    note: "Focused refresher on relational design, joins, aggregation, and query correctness.",
    learned: [
      "Writing explicit, index-friendly SQL patterns that pair cleanly with PostgreSQL, PostGIS, and Django ORM.",
    ],
    fileUrl: "/certificates/oreilly-learning-sql.pdf",
    badgeImage: "/images/certificates/oreilly-learning-sql.webp",
  },
  {
    id: "oreilly-prompt-engineering",
    title: "Prompt Engineering Basics",
    issuer: "Pearson / O'Reilly",
    date: "November 16, 2025",
    duration: "46m",
    featured: false,
    note: "Structured prompting techniques for deterministic JSON outputs, evaluation constraints, and tool calling.",
    learned: [
      "Controlling output schemas when integrating Gemini into StudyVerse quizzes and BunaVision defect summaries.",
    ],
    fileUrl: "/certificates/oreilly-prompt-engineering-basics.pdf",
  },
  {
    id: "oreilly-java",
    title: "Java from Scratch",
    issuer: "Packt / O'Reilly",
    date: "November 10, 2025",
    duration: "54h 51m",
    featured: false,
    note: "Comprehensive 54-hour foundation in strongly typed OOP, collections, concurrency primitives, and Java design patterns.",
    learned: [
      "Strong static typing discipline and interface-driven design alongside university OOP coursework.",
    ],
    fileUrl: "/certificates/oreilly-java-from-scratch.pdf",
    badgeImage: "/images/certificates/oreilly-java.webp",
  },
  {
    id: "oreilly-python-15-projects",
    title: "Python A-Z: 15 Projects",
    issuer: "Packt / O'Reilly",
    date: "October 2, 2025",
    duration: "25h 1m",
    featured: false,
    note: "Project-driven Python practice across automation, scripting, data parsing, and web utilities.",
    learned: [
      "Turning small scripts into structured, testable modules.",
    ],
    fileUrl: "/certificates/oreilly-python-a-to-z-15-projects.pdf",
    badgeImage: "/images/certificates/oreilly-python-a-to-z.webp",
  },
  {
    id: "oreilly-python-oop",
    title: "Python OOP A-Z & OOP in Python",
    issuer: "Packt & Pearson / O'Reilly",
    date: "Sep 30 – Oct 2, 2025",
    duration: "8h",
    featured: false,
    note: "Completed dual O'Reilly tracks on Python object modeling, composition, magic methods, and clean class hierarchies.",
    learned: [
      "Avoiding inheritance traps in favor of clean composition across Python web services.",
    ],
    fileUrl: "/certificates/oreilly-python-oop-a-to-z.pdf",
    badgeImage: "/images/certificates/oreilly-python-oop.webp",
  },
  {
    id: "oreilly-how-llms-work",
    title: "How LLMs Work & Machine Learning w/ scikit-learn",
    issuer: "Pearson / O'Reilly",
    date: "Sep – Nov 2025",
    featured: false,
    note: "Conceptual and practical exploration of transformer mechanics, tokenization, and classical ML baselines.",
    learned: [
      "Knowing when classical ML or deterministic rules outperform heavy LLM calls.",
    ],
    badgeImage: "/images/certificates/oreilly-how-llms-work.webp",
  },
  {
    id: "gebeya-track",
    title: "Gebeya / Safaricom Talent Cloud Certificates (4 Courses)",
    issuer: "Gebeya · Safaricom Talent Cloud",
    date: "January 9, 2025",
    duration: "24h total",
    featured: false,
    note: "Completed four accelerated modules on Gebeya's Talent Cloud Platform: Advanced C# Development (12h), Advanced JavaScript (5h), Front-End Web Development Essentials (4h), and Introduction to Kotlin (3h).",
    learned: [
      "Broadened cross-ecosystem fluency across JavaScript, C#, and Kotlin alongside core Python backend work.",
    ],
    fileUrl: "/certificates/gebeya-advanced-javascript.pdf",
  },
];
