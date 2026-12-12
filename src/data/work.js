import infineonLogo from "../assets/infineon-logo.svg";
import questLogo from "../assets/quest-logo.svg";
import synapxeLogo from "../assets/synapxe-logo.png";
// import osirisLogo from '../assets/osiris-logo.svg'

export const WORK_EXPERIENCE = [
  {
    id: 4,
    role: "Site Reliability Engineering Intern",
    company: "Infineon Technologies",
    summary: "Exploring how AI can help teams monitor infrastructure and keep systems reliable.",
    logo: infineonLogo,
    duration: "Present",
  },
  {
    id: 1,
    role: "Cloud Engineer Intern",
    company: "Synapxe",
    summary: "Upgraded Corppass authentication and worked on a clinical AI assistant for HealthierSG.",
    logo: synapxeLogo,
    duration: "Jun 2026 - Dec 2026",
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
    company: "Quest (Hire a Hero)",
    summary: "Built task moderation tools and a pricing engine, and deployed an internal GPT assistant.",
    logo: questLogo,
    duration: "Mar 2025 - Aug 2025",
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
    summary: "Migrated a legacy PHP platform to Next.js and TypeScript.",
    // logo: osirisLogo,
    duration: "Dec 2024 - Feb 2025",
    tags: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "tRPC"],
  },
];
