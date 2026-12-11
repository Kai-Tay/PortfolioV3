import infineonLogo from "../assets/infineon-logo.svg";
import questLogo from "../assets/quest-logo.svg";
import synapxeLogo from "../assets/synapxe-logo.png";
// import osirisLogo from '../assets/osiris-logo.svg'

export const WORK_EXPERIENCE = [
  {
    id: 4,
    role: "Site Reliability Engineering Intern",
    company: "Infineon Technologies",
    logo: infineonLogo,
    duration: "Present",
    description:
      "My focus is AIOps. I’m learning how teams monitor and maintain infrastructure and exploring where software engineering and AI can help keep systems reliable.",
  },
  {
    id: 1,
    role: "Cloud Engineer Intern",
    company: "Synapxe",
    logo: synapxeLogo,
    duration: "Jun 2026 - Dec 2026",
    description:
      "At Synapxe, I work on the HealthierSG Patient Care System, from Angular and Spring Boot updates to Corppass authentication and a LangGraph clinical assistant.",
    highlights: [
      "Translated HealthierSG requirements into Angular and Java Spring Boot changes and clarified the scope of API integrations with the team.",
      "Upgraded Corppass authentication to FAPI 2.0 with OIDC discovery and pushed authorization requests (PAR). Separated HTTP routes from authentication logic and added explicit cleanup for OAuth client connections.",
      "Developing a LangGraph clinical assistant with controlled access to patient-record tools and retrieval of clinical protocols. Using Floci to prototype cloud integrations locally.",
      "Implementing personal information detection, clinical scope classification, human approval and checks that ground responses in source material.",
    ],
    tags: [
      "Angular",
      "Java",
      "Spring Boot",
      "FAPI 2.0",
      "OIDC",
      "LangGraph",
      "Floci",
    ],
  },
  {
    id: 2,
    role: "Machine Learning Intern",
    company: "Quest Hyphen",
    logo: questLogo,
    duration: "Mar 2025 - Aug 2025",
    description:
      "At Quest Hyphen, I developed machine learning and generative AI solutions that enhanced platform intelligence, safety, and operational efficiency. My work ranged from NLP-powered classification systems to deploying internal AI tools used across the company.",
    highlights: [
      "Built AI-powered task classification and moderation systems.",
      "Developed a RAG-based pricing intelligence engine.",
      "Deployed an internal GPT assistant on Google Cloud.",
    ],
    tags: [
      "Python",
      "LangChain",
      "Vertex AI",
      "BERT",
      "React",
      "Flask",
      "Firebase",
    ],
  },
  {
    id: 3,
    role: "Full-Stack Developer Intern",
    company: "Osiris",
    // logo: osirisLogo,
    duration: "Dec 2024 - Feb 2025",
    description:
      "At Osiris, I helped modernize enterprise web applications by migrating legacy systems and building new features with a modern TypeScript-based stack. I worked closely with engineers and stakeholders to deliver scalable client-facing solutions.",
    highlights: [
      "Migrated a legacy PHP platform to Next.js and TypeScript.",
    ],
    tags: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "tRPC"],
  },
];
