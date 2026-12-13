export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  featured: boolean;
  summary: string;
  highlights: string[];
  technologies: string[];
  accent: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  deliverables: string[];
  tools: string[];
}

export interface ExperienceHighlight {
  index: string;
  role: string;
  organization: string;
  period: string;
  mode: string;
  highlights: string[];
}

export interface AwardHighlight {
  index: string;
  title: string;
  distinction: string;
  category: string;
  description: string;
}

export interface CertificationItem {
  index: string;
  title: string;
  issuer: string;
  category: "Certification" | "Workshop";
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  details: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROFILE = {
  name: "Sasindu Akalanka",
  fullName: "Sasindu Akalanka Digoarachchi",
  shortEyebrow: "Information Systems & Full-Stack",
  heroHeadline: "Building Reliable Systems & Digital Experiences",
  degree: "BSc (Hons) in Information Technology — Information Systems Engineering",
  university: "Sri Lanka Institute of Information Technology (SLIIT), Malabe Campus",
  secondaryEducation:
    "Richmond College, Galle (A/L, Technology Stream) · Christ Church Boys' College (O/L)",
  email: "sasinduakalanka1234@gmail.com",
  workEmail: "Sadarachchi@gmail.com",
  // TODO: Replace with your exact LinkedIn and GitHub profile URLs
  linkedinUrl: "https://www.linkedin.com",
  githubUrl: "https://github.com",
  languages: ["Sinhala (Native)", "English (Professional Working Proficiency)"],
};

export const HERO_CAPABILITIES = [
  { code: "(01)", label: "Full-Stack Development" },
  { code: "(02)", label: "Systems & Business Analysis" },
  { code: "(03)", label: "Software Quality Assurance" },
  { code: "(04)", label: "Data Analytics & Insights" },
];

export const TECH_STACK_STRIP = [
  "React",
  "Next.js",
  "TypeScript",
  "Spring Boot",
  "Java",
  "Python",
  "MongoDB",
  "AWS EC2",
  "Cloudflare R2",
  "Tailwind CSS",
];

export const INTRO_STATEMENTS = [
  "Information Systems Engineering undergraduate at SLIIT combining full-stack development, systems analysis, and research data auditing at Kantar.",
  "Trained in Software Quality Assurance and Agile Scrum delivery, turning complex requirements into structured architectures, clean APIs, and dependable user-centered products.",
];

export const INTRO_STATS = [
  { value: 6, suffix: "+", label: "End-to-End Systems Built" },
  { value: 4, suffix: "", label: "Core Engineering Domains" },
  { value: 100, suffix: "%", label: "Requirements & QA Driven" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "larvo",
    index: "01",
    title: "LARVO",
    subtitle: "Smart Clothing Shop Management System",
    category: "Full-Stack E-Commerce",
    year: "2025",
    featured: true,
    summary:
      "Analyzed business requirements and built an end-to-end storefront and inventory platform featuring catalog filtering, cart state management, order tracking, and admin analytics.",
    highlights: [
      "Implemented four-role access control (customer, staff, admin, owner) with JWT authentication stored in httpOnly cookies.",
      "Centralized all stock changes inside a dedicated inventory service while modeling returns, coupons, and purchase orders as separate domain entities.",
      "Validated end-to-end workflows across React components and REST APIs backed by MongoDB Atlas.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Vercel",
    ],
    accent: "#700c18",
  },
  {
    id: "eduflow",
    index: "02",
    title: "EduFlow",
    subtitle: "Cloud-Hosted Learning Management System",
    category: "Cloud & Agile Delivery",
    year: "2025",
    featured: true,
    summary:
      "Served as Scrum Master and developer on a collaborative academic platform, translating stakeholder requirements into sprint backlogs, user stories, and modular feature releases.",
    highlights: [
      "Led sprint planning, backlog refinement, and delivery cadence as Scrum Master.",
      "Integrated Cloudflare R2 object storage with a Spring Boot backend hosted on AWS EC2 for secure course material distribution.",
      "Engineered modular REST endpoints for course access and academic workflows.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Maven",
      "Cloudflare R2",
      "AWS EC2",
      "Git",
      "Agile / Scrum",
    ],
    accent: "#ff5900",
  },
  {
    id: "insurance-claims",
    index: "03",
    title: "Insurance Claims & Plan System",
    subtitle: "Enterprise Claims Processing Application",
    category: "Systems & Backend",
    year: "2025",
    featured: true,
    summary:
      "Designed and implemented an enterprise claims processing system centered on clean relational modeling, policy plan rules, and transactional integrity.",
    highlights: [
      "Modeled normalized relational database schemas for policy plans and multi-stage claim approval workflows.",
      "Validated business rules and database transactions using Spring Data JPA to keep policy and claim records consistent.",
      "Applied formal Systems Analysis & Design documentation to align data flow with business constraints.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Systems Analysis & Design",
      "SQL",
    ],
    accent: "#700c18",
  },
  {
    id: "stress-prediction",
    index: "04",
    title: "AI Stress Level Prediction",
    subtitle: "Data Analytics & Machine Learning Project",
    category: "Data & ML",
    year: "2024",
    featured: false,
    summary:
      "Built an analytical pipeline that cleans device-usage datasets, surfaces behavioral correlations, and engineers features to model user stress patterns.",
    highlights: [
      "Cleaned noisy device-usage datasets and handled missing or inconsistent records.",
      "Performed exploratory data analysis (EDA) and feature engineering to model stress indicators.",
    ],
    technologies: ["Python", "Data Cleaning", "Exploratory Analysis", "ML Modeling"],
    accent: "#ff5e2b",
  },
  {
    id: "iot-water",
    index: "05",
    title: "IoT Water Monitoring System",
    subtitle: "Embedded Sensor Hardware Prototype",
    category: "IoT & Hardware",
    year: "2024",
    featured: false,
    summary:
      "Constructed a connected water monitoring prototype using ESP8266 and Arduino microcontrollers for real-time telemetry capture.",
    highlights: [
      "Interfaced hardware sensors with ESP8266/Arduino for continuous water quality and level monitoring.",
      "Structured reliable embedded read cycles for prototype validation.",
    ],
    technologies: ["ESP8266", "Arduino", "C", "Embedded Systems"],
    accent: "#700c18",
  },
  {
    id: "hotel-reservation",
    index: "06",
    title: "Hotel Room Reservation System",
    subtitle: "MVC Web-Based Booking Platform",
    category: "Web Architecture",
    year: "2024",
    featured: false,
    summary:
      "Developed a room booking and availability management web application built strictly around the MVC pattern with usability validation.",
    highlights: [
      "Implemented server-rendered booking and room availability flows using Java Servlets and JSP.",
      "Conducted functional and usability validation across reservation user journeys.",
    ],
    technologies: ["Java Servlets", "JSP", "MVC Architecture", "HTML5/CSS3"],
    accent: "#ff5900",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "fullstack",
    code: "001",
    title: "Full-Stack Development",
    description:
      "End-to-end web applications built with modular React/TypeScript frontends and resilient Node.js or Spring Boot backends.",
    deliverables: [
      "Role-based authentication & secure REST APIs",
      "Responsive interfaces with Tailwind CSS & React",
      "Database schema design (MongoDB, MS SQL, Supabase)",
    ],
    tools: ["React", "TypeScript", "Node.js", "Spring Boot", "MongoDB"],
  },
  {
    id: "analysis",
    code: "002",
    title: "Business & Systems Analysis",
    description:
      "Bridging stakeholder goals and technical execution through clear requirements engineering, process modeling, and structured system specifications.",
    deliverables: [
      "Requirements elicitation & functional specifications",
      "UML diagrams & process workflow modeling",
      "Technical documentation & domain entity mapping",
    ],
    tools: ["UML", "Requirements Engineering", "Process Modeling", "SDLC"],
  },
  {
    id: "qa",
    code: "003",
    title: "Software Quality Assurance",
    description:
      "Ensuring software reliability across the SDLC/STLC with structured test case design, defect tracking, and end-to-end workflow verification.",
    deliverables: [
      "Comprehensive test plans & test case matrices",
      "Functional, usability & regression validation",
      "Structured bug reporting & root-cause tracking",
    ],
    tools: ["SQA", "SDLC / STLC", "Test Case Design", "Bug Reporting"],
  },
  {
    id: "data",
    code: "004",
    title: "Data Quality & Analytics",
    description:
      "Applying real-world research auditing experience from Kantar alongside Python exploratory analysis to turn raw datasets into trustworthy insights.",
    deliverables: [
      "Quantitative & qualitative dataset auditing",
      "Anomaly detection, data cleaning & structuring",
      "Exploratory analysis & feature engineering",
    ],
    tools: ["Python", "Data Cleaning", "EDA", "MS SQL", "Auditing"],
  },
  {
    id: "cloud",
    code: "005",
    title: "Cloud & Deployment",
    description:
      "Deploying and operating cloud-hosted applications with object storage integration, Linux server management, and automated workflows.",
    deliverables: [
      "Backend hosting on AWS EC2 & Linux (Ubuntu)",
      "Secure file storage with Cloudflare R2",
      "Frontend deployments on Vercel & CI/CD basics",
    ],
    tools: ["AWS EC2", "Cloudflare R2", "Vercel", "Ubuntu", "Git/GitHub"],
  },
  {
    id: "agile",
    code: "006",
    title: "Agile & Scrum Delivery",
    description:
      "Keeping cross-functional teams aligned from sprint backlog creation to incremental feature delivery with clear scope and schedule management.",
    deliverables: [
      "Sprint backlogs, user stories & estimation",
      "Scrum facilitation & blocker resolution",
      "Project scope, risk & schedule tracking",
    ],
    tools: ["Agile / Scrum", "Sprint Planning", "Scope Management", "Git"],
  },
];

export const EXPERIENCE_HIGHLIGHT: ExperienceHighlight = {
  index: "01",
  role: "Research Assistant",
  organization: "Kantar",
  period: "2025 – Present",
  mode: "Part-time · On-site",
  highlights: [
    "Collect, validate, and audit quantitative and qualitative research datasets, keeping records accurate for client reporting.",
    "Flag data anomalies, organize structured records, and coordinate with on-site teams to meet project deadlines.",
  ],
};

export const AWARD_HIGHLIGHT: AwardHighlight = {
  index: "02",
  title: "The Duke of Edinburgh's International Award",
  distinction: "Gold & Silver Awardee",
  category: "Leadership",
  description:
    "Recognized at both Gold and Silver levels for sustained community service, leadership, resilience, and personal development.",
};

export const UOM_CERTIFICATIONS: CertificationItem[] = [
  {
    index: "01",
    title: "Introduction to Software Quality Assurance",
    issuer: "University of Moratuwa (CODL)",
    category: "Certification",
  },
  {
    index: "02",
    title: "Agile Project Management in ICT Projects",
    issuer: "University of Moratuwa (CODL)",
    category: "Certification",
  },
  {
    index: "03",
    title: "Foundations of Project Management",
    issuer: "University of Moratuwa (CODL)",
    category: "Certification",
  },
  {
    index: "04",
    title: "Project Scope and Schedule Management",
    issuer: "University of Moratuwa (CODL)",
    category: "Certification",
  },
];

export const OTHER_CERTIFICATIONS_AND_WORKSHOPS: CertificationItem[] = [
  {
    index: "05",
    title: "Industrial Cybersecurity Essentials",
    issuer: "Cisco",
    category: "Certification",
  },
  {
    index: "06",
    title: "Introduction to Cybersecurity",
    issuer: "Sri Lanka Youth, Maharagama",
    category: "Certification",
  },
  {
    index: "07",
    title: "Introduction to DevOps",
    issuer: "MS Club of SLIIT & Sysco LABS",
    category: "Workshop",
  },
  {
    index: "08",
    title: "Flutter Hands-On Workshop",
    issuer: "C Clarke International Institute of Digital Sciences",
    category: "Workshop",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover & Analyze",
    summary: "Clarify business requirements, stakeholder constraints, and data flows.",
    details:
      "Every project starts by mapping user stories, UML flows, and edge cases before writing a single line of code—ensuring technical architecture solves the exact problem.",
  },
  {
    step: "02",
    title: "Design & Model",
    summary: "Structure normalized schemas, role boundaries, and intuitive UI systems.",
    details:
      "From separating domain entities (returns, coupons, purchase orders) to crafting responsive interfaces, clear structure prevents bugs down the road.",
  },
  {
    step: "03",
    title: "Develop & Integrate",
    summary: "Build modular frontends, resilient APIs, and cloud storage pipelines.",
    details:
      "Iterative Agile sprints combining React/TypeScript, Spring Boot or Node.js, and cloud infrastructure like AWS EC2, Cloudflare R2, and Vercel.",
  },
  {
    step: "04",
    title: "Validate & Deliver",
    summary: "Execute end-to-end QA testing, data audits, and production verification.",
    details:
      "Applying SQA principles and dataset validation discipline to test workflows, verify permissions, and ship dependable, user-centered solutions.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What internship or entry-level roles are you currently seeking?",
    answer:
      "I am seeking internship opportunities in Business Analysis, Systems Analysis, Requirements Engineering, Software Quality Assurance (QA), Data Analytics, Full-Stack Development, UI/UX Engineering, or IT Support.",
  },
  {
    question: "What is your academic background and current year?",
    answer:
      "I am an undergraduate pursuing a BSc (Hons) in Information Technology specializing in Information Systems Engineering at SLIIT (Malabe Campus), with coursework spanning Systems Analysis & Design, Requirements Engineering, DBMS, SQA, Data Analytics, and Web Development.",
  },
  {
    question: "What kind of real-world experience do you have?",
    answer:
      "Since 2025, I have worked part-time on-site as a Research Assistant at Kantar, where I collect, validate, and audit quantitative and qualitative datasets, flag anomalies, and coordinate with teams to meet client reporting deadlines.",
  },
  {
    question: "Which tech stacks are you strongest in?",
    answer:
      "On the web and backend side, I build with React, TypeScript, Next.js, Tailwind CSS, Node.js/Express, and Java Spring Boot / Spring Data JPA backed by MongoDB, MS SQL, or Supabase. For data and cloud, I use Python, AWS EC2, Cloudflare R2, and Vercel.",
  },
  {
    question: "Have you led teams or worked in Agile environments?",
    answer:
      "Yes. On the EduFlow Cloud-Hosted LMS project, I served as both Scrum Master and developer—translating stakeholder needs into sprint backlogs, user stories, and coordinated feature releases. I also hold University of Moratuwa (CODL) certifications in Agile Project Management and Scope & Schedule Management.",
  },
  {
    question: "How can a recruiter or team get in touch with you?",
    answer:
      "You can reach me directly by email at sasinduakalanka1234@gmail.com or Sadarachchi@gmail.com, or connect via the LinkedIn and GitHub links in the navigation drawer and footer.",
  },
];
