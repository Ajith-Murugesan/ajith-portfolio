export const profile = {
  name: "Ajith M",
  eyebrow: "AI Engineer · Chennai, India",
  headline: "Generative AI | LLMs | RAG | AI Agents | Python",
  location: "Chennai, India",
  phone: "+91 9360604742",
  phoneHref: "tel:+919360604742",
  email: "meajithmurugesan@gmail.com",
  github: "https://github.com/Ajith-Murugesan",
  linkedin: "https://www.linkedin.com/in/ajithmurugesan/",
  summary:
    "AI Engineer with 3+ years of software engineering experience specializing in Generative AI, Large Language Models, Retrieval-Augmented Generation, and AI agent workflows. I build reliable LLM-powered applications with Python, FastAPI, LangChain, LangGraph, and Google Vertex AI Gemini.",
} as const;

export const skillGroups = [
  ["Generative AI & LLMs", ["Google Gemini", "Vertex AI", "Prompt Engineering", "Context Engineering", "Structured JSON Outputs", "AI Guardrails"]],
  ["RAG & AI Agents", ["RAG", "Embeddings", "Sentence Transformers", "Semantic Search", "Vector Databases", "LangChain", "LangGraph", "Multi-Agent Systems", "Tool Calling", "Function Calling"]],
  ["Languages", ["Python", "JavaScript", "C#", "SQL"]],
  ["Backend & APIs", ["FastAPI", "Pydantic", "Async Programming", "REST APIs", ".NET Core", "Node.js", "Express.js"]],
  ["Frontend & Mobile", ["React.js", "Angular", "Ionic", "Capacitor"]],
  ["Data, Cloud & DevOps", ["PostgreSQL", "MSSQL", "MongoDB", "GCP", "Pub/Sub", "AWS", "Azure", "Docker", "Terraform", "Git"]],
  ["AI-Assisted Development", ["GitHub Copilot", "Windsurf"]],
] as const;

export const experience = [
  { role: "Junior Associate", period: "January 2025–Present", summary: "Build Generative AI and full-stack applications at KANINI Software Solutions Inc. Developed SmartHandoff with Python, FastAPI, LangChain, Vertex AI Gemini, semantic search, GCP Pub/Sub, Angular, and PostgreSQL while continuing to deliver enterprise APIs and web features." },
  { role: "Trainee Associate", period: "January 2024–January 2025", summary: "Developed enterprise full-stack features and API integrations with React.js, Angular, .NET Core, Node.js, PostgreSQL, MSSQL, and MongoDB. Integrated AWS S3 and SQS and contributed to debugging, refactoring, and release delivery." },
  { role: "Intern Trainee", period: "February 2023–January 2024", summary: "Developed and tested web features, REST APIs, and database-driven functionality with .NET Core, Entity Framework, Dapper, and MSSQL for internal and client-facing enterprise applications." },
] as const;

export const projects = [
  {
    group: "AI & Healthcare",
    client: "Organizational Hackathon · 3rd Place",
    title: "SmartHandoff — AI-Powered Healthcare Transition Platform",
    abstract: "A multi-agent healthcare AI platform that automates clinical handoffs, generates discharge documentation, and supports grounded patient discharge communication.",
    contribution: "Designed LLM workflows with a coordinator and specialist agents, integrated ADT events through Pub/Sub, and generated Pydantic-validated clinical documents with Gemini on Vertex AI.",
    details: [
      "Built a grounded discharge chatbot with Gemini Flash and managed conversation history.",
      "Generated handoff checklists and discharge summaries as validated structured JSON.",
      "Validated multilingual instructions using back-translation and semantic similarity.",
      "Combined Gemini and keyword detection for emergency-message classification.",
      "Added retries, timeouts, fallback templates, guardrails, and human approval workflows.",
    ],
    technologies: ["Python", "FastAPI", "LangChain", "Vertex AI Gemini", "Sentence Transformers", "Angular", "PostgreSQL", "GCP Pub/Sub"],
    featured: true,
  },
  {
    group: "Healthcare Applications",
    client: "DaVita",
    title: "Secure Healthcare Messaging Platform",
    abstract: "A secure healthcare messaging application supporting communication among care teams and patients, document and image sharing, and notifications.",
    contribution: "Developed cross-platform web and mobile experiences and contributed to backend integrations supporting secure client workflows.",
    details: ["Developed responsive features with Angular and Ionic.", "Delivered Android, iOS, iPad, and web experiences with Capacitor.", "Contributed to .NET Core REST APIs and PostgreSQL integrations."],
    technologies: ["Angular", "Ionic", "Capacitor", ".NET Core", "PostgreSQL", "REST APIs"],
    featured: false,
  },
] as const;

export const enterpriseApplications = [
  {
    title: "Account Planning Platform",
    category: "Deloitte · APT | Financial Planning",
    description:
      "Developed an enterprise financial planning platform to replace manual Excel-based planning with an automated and scalable solution. The platform uses historical data and predefined formulas to generate annual financial plans, improving planning consistency and operational efficiency.",
    contributions: [
      "Developed financial planning features, automated calculations, and a two-level submission workflow covering initial submission and review/final approval.",
      "Built backend APIs using ASP.NET Core, Entity Framework, and Web API to support business logic and data processing.",
      "Implemented responsive dashboards and submission interfaces using Angular and Angular Material.",
      "Integrated AWS S3 for cloud storage and AWS SQS for messaging and workflow processing.",
    ],
    impact: [
      "Reduced dependence on manual Excel-driven financial planning.",
      "Improved visibility into financial planning activities through dashboard tracking.",
      "Supported better efficiency and accountability across sector and industry leads.",
    ],
    technologies: ["ASP.NET Core", "ADO.NET", "Entity Framework", "Web API", "Angular", "Angular Material", "PostgreSQL", "AWS S3", "AWS SQS", "AWS Lambda"],
  },
  {
    title: "Architecture Review Platform",
    category: "Deloitte · ARP | Architecture Governance",
    description:
      "Developed a centralized enterprise platform to standardize architecture document reviews and approvals across project teams. The application supports multi-level validation by architects before documents are finalized.",
    contributions: [
      "Implemented multi-level approval workflows for architecture documents.",
      "Developed document export functionality and automated email notifications following approvals.",
      "Built responsive user interfaces using Angular and Angular Material.",
      "Contributed to backend APIs using ASP.NET Core, ADO.NET, and related data-access technologies for approval workflows and document management.",
    ],
    impact: [
      "Streamlined document review and approval processes.",
      "Improved consistency and traceability in architecture validation.",
      "Centralized documentation, approval workflows, and stakeholder notifications.",
    ],
    technologies: ["ASP.NET Core", "ADO.NET", "Entity Framework", "Web API", "Angular", "Angular Material", "PostgreSQL", "AWS S3", "AWS SQS", "AWS Lambda"],
  },
  {
    title: "Physical Access Management Portal",
    category: "Deloitte · PAPA | Access Management",
    description:
      "Developed an enterprise access management platform for handling room and resource access requests across multiple regions. The application manages approvals, provisioning, periodic reviews, and audit activities.",
    contributions: [
      "Built multi-level approval workflows for access requests before provisioning.",
      "Implemented review cycles to support access extensions and revocations based on business requirements.",
      "Developed automated email notifications for submission, approval, provisioning, and expiry stages.",
      "Contributed audit features that enabled auditors to monitor access activities across regions.",
    ],
    impact: [
      "Strengthened access governance through structured approvals and auditing.",
      "Reduced manual coordination through automated notifications and review cycles.",
      "Improved centralized visibility into regional access management activities.",
    ],
    technologies: ["ASP.NET Core", "ADO.NET", "Entity Framework", "Web API", "Angular", "Angular Material", "PostgreSQL", "AWS S3", "AWS SQS", "AWS Lambda"],
  },
  {
    title: "Enterprise Resource and Document Repository",
    category: "Deloitte · YODA | Document Management",
    description:
      "Developed a centralized enterprise resource-sharing platform for organizing, searching, and securely accessing organizational documents. The platform supports controlled document access, role-based permissions, and approval-driven governance.",
    contributions: [
      "Developed document upload, search, and retrieval functionality.",
      "Implemented role-based access control for public, private, and restricted document access.",
      "Built multi-level approval workflows for requests to access restricted documents.",
      "Collaborated with cross-functional teams to deliver secure and user-friendly functionality.",
    ],
    impact: [
      "Centralized organizational document discovery and knowledge sharing.",
      "Improved access governance through role-based permissions and approvals.",
      "Streamlined document retrieval, sharing, and access request processes.",
    ],
    technologies: ["ASP.NET Core", "ADO.NET", "Entity Framework", "Web API", "Angular", "Angular Material", "PostgreSQL", "AWS S3", "AWS SQS", "AWS Lambda"],
  },
  {
    title: "Event Scheduling and Management Platform",
    category: "Deloitte · IArriveD | Event Management",
    description:
      "Developed an event scheduling and management platform that enables users to organize events across organizational locations, allocate meeting rooms or spaces, manage participants, and coordinate attendance.",
    contributions: [
      "Developed event creation, participant management, and room allocation functionality.",
      "Implemented automated email notifications for event participants.",
      "Built QR code generation and distribution functionality to support event check-in.",
      "Developed participant data import and export functionality to improve administrative efficiency.",
    ],
    impact: [
      "Streamlined event scheduling and participant communication.",
      "Supported more efficient attendance tracking through QR-based check-in.",
      "Reduced manual administrative effort through participant data import and export.",
    ],
    technologies: ["ASP.NET Core", "ADO.NET", "Entity Framework", "Web API", "Angular", "Angular Material", "PostgreSQL", "AWS S3", "AWS SQS", "AWS Lambda"],
  },
] as const;

export const enterpriseStack = {
  Backend: ["C#", "ASP.NET Core", "Web API", "ADO.NET", "Entity Framework"],
  Frontend: ["Angular", "HTML", "SCSS", "Angular Material"],
  Database: ["PostgreSQL"],
  "Cloud & Messaging": ["AWS S3", "AWS SQS", "AWS Lambda"],
} as const;

export type PortfolioProject = {
  group: "AI & Healthcare" | "Healthcare Applications" | "Enterprise Applications";
  category: string;
  title: string;
  description: string;
  contribution: string;
  details: readonly string[];
  impact: readonly string[];
  technologies: readonly string[];
  featured: boolean;
};

export const portfolioProjects: readonly PortfolioProject[] = [
  ...projects.map((project) => ({
    group: project.group,
    category: project.client,
    title: project.title,
    description: project.abstract,
    contribution: project.contribution,
    details: project.details,
    impact: [],
    technologies: project.technologies,
    featured: project.featured,
  })),
  ...enterpriseApplications.map((project) => ({
    group: "Enterprise Applications" as const,
    category: project.category,
    title: project.title,
    description: project.description,
    contribution: project.contributions[0],
    details: project.contributions,
    impact: project.impact,
    technologies: project.technologies,
    featured: false,
  })),
];

export const awards = [
  ["3rd Place — Organizational Hackathon", "SmartHandoff was recognized for its multi-agent approach to safer, more efficient healthcare transitions."],
  ["Client's Champion Award", "Recognized for delivering value and supporting successful client outcomes."],
  ["Learning Champion Award", "Recognized for continuous learning and applying new technologies."],
  ["Best Team Player Award", "Recognized for collaboration, ownership, and contributions to team success."],
] as const;
