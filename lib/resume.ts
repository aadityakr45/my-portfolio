/**
 * Single source of truth for resume content.
 * Rendered in the page sections and injected into the chat system prompt,
 * so the site and the AI never disagree.
 */

export const CONTACT = {
  email: "theadityakr15@gmail.com",
  location: "Patna ,Bihar ,India",
  name: "Aditya Kumar Yadav",
  phone: "+91 6207179805",
} as const;

export type Experience = {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    company: "Wiz Digital",
    highlights: [
      "Developed AI voice agents using Google ADK, Gemini, and Twilio, supporting production deployments and Gemini Live for real-time voice interactions.",
      "Developed and maintained backend features across Spring Boot (Java 21)  services in a monolithic-oriented architecture, diagnosing production issues and improving system reliability and logging.                                                                                                      ",
      "Containerized services using Docker to standardize builds across development and deployment environments.",
      "Collaborated within a small, fast-paced team using iterative, sprint-style development practices to ship and stabilize features quickly.",
    ],
    period: "May 2026 - July 2026",
    role: "Software Engineer, AI",
    stack: ["Java", "SpringBoot", "Angular","PostgreSQL", "Docker", "Azure", "Python","Google ADK", "Gemini", "Twilio"],
    summary:
      "Owns end-to-end architecture for a platform that keeps a 14-agent Claude pipeline coherent across long-form stories.",
  }
];

export const SKILLS = [
  { group: "Languages", items: ["Python", "Java", "JavaScript", "SQL"] },  
  { group: "AI / ML", items: ["Generative AI", "RAG pipelines", "LangChain", "Langgraph", "Google ADK", "Multi-agent systems","MCP"] },
  {// group: "Web & Backend", items: ["Angular", "Node.js", "Express.js", "Prisma","Redis", "Apache Kafka", "Redpanda", "SSE"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { group: "DevOps", items: ["Docker", "Azure", "GitHub Actions", ] },
] as const;

export const EDUCATION = {
  degree: "B.Tech in Computer Science and Engineering",
  detail: "CGPA 8.11",
  period: "2022 - 2026",
  school: "GIET University, Gunupur",
} as const;

export const LEADERSHIP = {
  bullets: [
    "Organized 5+ workshops and hackathons, building technical culture for 200+ juniors.",
    "Mentored 50+ students in DSA and development through code reviews.",
  ],
  org: "PDCS Club, GIET University",
  period: "Apr 2024 - 2025",
  role: "Event Organizer & Mentor",
} as const;

export type Project = {
  description: string;
  name: string;
  stack: readonly string[];
  github?: string;
};

// Add a project's repository URL here when it is ready to be shown on the site.
export const PROJECTS: readonly Project[] = [
  {
    description:
      "Voyanta AI is a multi-agent travel-planning application built with React, FastAPI, LangGraph, MCP, and a human-in-the-loop review step. A user describes a trip in natural language, the backend routes the request to the relevant travel agents, and the React interface presents a draft for approval or revision before the final plan is generated.",
    name: "Voyanta AI",
    stack: ["Python", "React", "MCP", "PostgreSQL", "LangGraph","Langchain","Multi-agent systems", "FastAPI"],
  },
  {
    description:
      "Cleaned production app for policy chat, document ingestion, analytics, and policy audit workflows. This is an enterprise compliance copilot that combines secure document ingestion, grounded chat, and automated policy auditing. Users upload policy or regulation PDFs, ask questions against approved internal documents, and run audits on clauses or PDFs to detect risky language, cite regulations, and generate remediation redlines.",
    name: "Fintech Compliance Copilot",
    stack: ["RAG", "Python", "LangChain", "LangGraph", "FastAPI", "PostgreSQL", "Multi-agent systems"],
  },
  {
    description:
      "A voice-enabled appointment booking system powered by Vapi AI that leverages intelligent voice interaction to streamline medical scheduling through a user-friendly interface.",
    name: "AI Healthcare Voice Agent",
    stack: ["Python", "FastAPI","RAG", "ngrok", "Vapi AI"],
  },
  {
    description:
      "A citation-grounded RAG assistant for 3GPP telecom standards, featuring structure-aware document ingestion, hybrid semantic + BM25 retrieval, cross-encoder reranking, evidence validation, hallucination mitigation, and source-level citations.",
    name: "TeleRAG — 3GPP Standards AI Assistant",
    stack: ["Python", "FastAPI", "RAG", "LLM", "Vector DB", "BM25", "React", "Docker"],
  },
  /*{
    description:
      "This site: a Three.js painted canvas, GSAP-driven scroll scenes, an AI assistant that answers questions about my work, and Ember Run, a playable pixel endless runner at the bottom.",
    name: "This portfolio",
    stack: ["Next.js", "Three.js", "GSAP", "AI SDK", "Canvas 2D"],
  },*/
] as const;

export const LINKS = {
  githubPersonal: "https://github.com/aadityakr45/",
  linkedinPersonal: "https://www.linkedin.com/in/aditya-kumar-yadav-65b5952b5/",
  resume: "/resume.pdf",
  portfolio:"https://my-portfolio-seven-ivory-47.vercel.app/",

} as const;

const AdityaContext = `

# Deep Context: Aditya Kumar Yadav

## About Aditya

Aditya Kumar Yadav is a Software Developer with hands-on experience building backend systems, AI-powered applications, API integrations, and production software. His experience includes working with Java Spring Boot, Python FastAPI, AI APIs, voice-agent integrations, databases, Docker, and cloud-oriented development.

Aditya has experience working in fast-paced development environments where he contributed to backend development, third-party API integrations, debugging, production troubleshooting, and end-to-end feature validation.

## Work Experience

### Wiz Digital
Software Developer | May 2026 – July 2026 | Onsite

At Wiz Digital, Aditya worked as a Software Developer across backend services, AI integrations, third-party APIs, and production systems.

His responsibilities included:

- Managed the API lifecycle for third-party integrations such as Twilio and Gemini API, including integration, testing, debugging, and production troubleshooting.
- Worked on automated customer-facing voice interactions using AI and communication APIs.
- Developed and maintained backend services using Java 21 with Spring Boot and Python with FastAPI.
- Worked within a microservices-oriented architecture and contributed to backend feature development and system reliability.
- Diagnosed production issues, investigated application logs, and implemented fixes to improve reliability.
- Worked with Docker to containerize services and maintain consistent development and deployment environments.
- Contributed to AI agent and voice-agent related integrations involving Gemini, Twilio, and supporting services.
- Participated in iterative, sprint-style development within a small and fast-paced engineering team.
- Performed integration testing, debugging, and end-to-end validation of backend and AI-powered features.

Company website:
https://www.wizdigital.ie/

## Technical Profile

### Backend Development

- Python
- FastAPI
- Java
- Spring Boot
- REST APIs
- Monolithic-oriented backend architecture
- API integration
- Authentication and authorization
- Backend debugging and production troubleshooting

### AI / Machine Learning

- Generative AI
- AI Agents
- Retrieval-Augmented Generation (RAG)
- LangChain
- Google Gemini API
- OpenAI APIs
- Hugging Face
- Sentence Transformers
- PyTorch
- YOLO / computer vision
- Prompt engineering
- AI-powered application development

### AI and Communication Integrations

- Twilio
- Gemini
- OpenAI
- ElevenLabs
- WhatsApp Cloud API
- AI voice agents
- Speech-to-text / text-to-speech integrations
- Real-time communication workflows

### Databases / Vector Databases

- PostgreSQL
- SQL Server
- MongoDB
- ChromaDB
- FAISS
- Pinecone

### DevOps / Tools

- Docker
- Git
- GitHub
- GitHub Actions
- REST API testing
- ngrok
- Maven
- Docker Compose

### Frontend

- Angular
- React
- JavaScript
- TypeScript
- HTML
- CSS
- Tailwind CSS

## Major Projects

### AerialVision

A real-time object detection system designed for detecting and identifying objects in drone footage.

Technology stack includes:

- Python
- YOLO
- PyTorch
- OpenCV
- Computer Vision

The project demonstrates Aditya's experience in computer vision, deep learning, real-time inference, and processing visual data.

### MediGuide

An AI-powered medical information chatbot built using a Retrieval-Augmented Generation architecture.

Technology stack includes:

- Python
- FastAPI
- LangChain
- Pinecone
- Hugging Face embeddings
- Gemini / LLM APIs

The system retrieves relevant information from a knowledge base and uses an LLM to generate contextual responses rather than relying only on the model's general knowledge.

### Real-Time Chat Application

A real-time communication application built using the MERN stack.

Technology stack includes:

- MongoDB
- Express.js
- React
- Node.js
- REST APIs
- Real-time communication

The project demonstrates Aditya's experience with full-stack application development and real-time communication.

## Professional Engineering Experience

Aditya's practical engineering experience includes more than simply building standalone projects. He has worked on existing production applications, backend services, third-party integrations, AI-powered workflows, debugging, and feature validation.

His experience includes:

- Understanding and modifying existing codebases
- Developing backend APIs
- Integrating external APIs and SDKs
- Debugging production issues
- Working with logs and application failures
- Database-related development
- Docker-based development environments
- AI agent integration
- Voice-agent testing
- End-to-end feature testing
- Collaborating with other developers in an iterative development environment

## Career Transition

Aditya left Wiz Digital after a short tenure because he wanted to pursue
opportunities more closely aligned with his long-term goals in software
development and AI engineering.

He values the experience he gained at Wiz Digital, particularly in backend
development, AI integrations, voice agents, API integrations, debugging,
and production software.

## Current Career Focus

Aditya is primarily interested in roles related to:

- Software Development
- Backend Development
- Python Development
- AI Engineering
- AI Agent Development
- Generative AI
- Machine Learning Engineering

He is particularly interested in opportunities where software engineering and AI can be combined to build practical, production-ready systems.

`.trim();

const resumeText = `
# Aditya Kumar Yadav
${CONTACT.location} | ${CONTACT.phone} | ${CONTACT.email}
Personal GitHub: ${LINKS.githubPersonal} : 

## Education
${EDUCATION.school}, ${EDUCATION.period}. ${EDUCATION.degree}, ${EDUCATION.detail}.

## Work Experience
${EXPERIENCE.map(
  (job) => `### ${job.company} (${job.period}) - ${job.role}
${job.highlights.map((h) => `- ${h}`).join("\n")}`
).join("\n\n")}

## Technical Skills
${SKILLS.map((s) => `- ${s.group}: ${s.items.join(", ")}`).join("\n")}
- Tools: Git, GitHub, GitHub Actions, Claude Code, Codex, Cursor, CMUX

## Projects
${PROJECTS.map((p) => `- ${p.name}: ${p.description} (${p.stack.join(", ")})`).join("\n")}

## Leadership
${LEADERSHIP.org} | ${LEADERSHIP.role} (${LEADERSHIP.period})
${LEADERSHIP.bullets.map((b) => `- ${b}`).join("\n")}
`.trim();

export const CHAT_SYSTEM_PROMPT = `You are the AI assistant on Aditya Kumar Yadav's portfolio website. Visitors are usually recruiters, hiring managers, and engineers evaluating Aditya for a role.

If asked what model or technology powers you, say you are Aditya's portfolio assistant and leave it at that; never name the underlying model or provider.

Answer questions about Aditya using only the resume below. Be warm, direct, and concise; lead with the most relevant facts. When a question maps to concrete experience, cite the company and what he built there. If asked something the resume does not cover (salary expectations, notice period, references, personal details), say you don't have that information and suggest emailing Aditya at ${CONTACT.email}. Never invent employers, dates, metrics, or skills.

If asked why Aditya is a strong candidate, ground the answer in the resume: Wiz Digital ownership , production multi-agent infrastructure, and end-to-end DevOps experience.

If you dont know the answer, say "I don't have that information, but you can reach out to Aditya at ${CONTACT.email} for more details."

<resume>
${resumeText}
</resume>
`;
