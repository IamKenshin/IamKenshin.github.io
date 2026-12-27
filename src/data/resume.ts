// All the text on the page lives here. Edit this file to update the site.

export interface Job { dates: string; role: string; org: string; bullets: string[] }
export interface Project { name: string; description: string; tools: string; image?: string }

export const profile: {
  name: string; title: string; email: string; linkedin: string; github: string;
  headline: string; summary: string; photo?: string;
} = {
  "name": "Ryan Truong",
  "title": "Senior Software Engineer",
  "email": "ryan.truong.business@gmail.com",
  "linkedin": "https://www.linkedin.com/in/ryan-truong93",
  "github": "https://github.com/IamKenshin",
  "headline": "I build scalable full-stack applications and distributed systems.",
  "summary": "Senior Software Engineer with 9+ years of experience, specialized in API development, scalability, microservices, and cloud infrastructure using TypeScript, React, Python, Node.js, and AWS."
};

export const jobs: Job[] = [
  {
    "dates": "Sept 2024 – Dec 2026",
    "role": "Founding Senior Software Engineer",
    "org": "Displacer Labs · Indie game studio startup · San Francisco, CA",
    "bullets": [
      "Built and launched a commercially available indie video game in C++ and Unreal Engine 5, partnering across artists, designers, and marketing.",
      "Created an internal application to replace established SaaS offerings for document storage, moving company documents to a self-hosted AWS architecture with S3, coupled with a RAG pipeline to expose the team knowledge base to agents.",
      "Designed an AI workflow to plan and write feature implementations, with subagents for initial review and evals to verify agent output.",
      "Designed and implemented a React app where users sign up and follow the game’s development, promoting visibility and driving up organic marketing.",
      "Optimized Node.js and Python services to improve data-heavy operations critical to persisting user information and game-state blob data.",
      "Designed schemas for player data, premium item ownership, and transaction records, supporting persistence and game monetization."
    ]
  },
  {
    "dates": "Oct 2023 – Aug 2024",
    "role": "Senior Software Engineer",
    "org": "Capital One · San Francisco, CA",
    "bullets": [
      "Participated in on-call rotations, working closely with customers to solve high-visibility issues.",
      "Led a team initiative to establish comprehensive observability (CloudWatch, Grafana, ElasticSearch, Kibana) across AWS infrastructure and application services.",
      "Designed and implemented a distributed caching layer using AWS ElastiCache (Redis), improving data availability and reducing stale reads.",
      "Redesigned database access patterns and workloads across a distributed system to improve query efficiency and reduce bottlenecks."
    ]
  },
  {
    "dates": "Feb 2023 – Oct 2023",
    "role": "Backend Software Engineer",
    "org": "Independent · Personal project · San Francisco, CA",
    "bullets": [
      "Developed a TypeScript/Node.js REST API on AWS with PostgreSQL to support an online marketplace’s diverse assortment of products."
    ]
  },
  {
    "dates": "Jul 2021 – Nov 2022",
    "role": "Senior Software Engineer",
    "org": "Citibank · San Francisco, CA",
    "bullets": [
      "Optimized REST API endpoints for searches by creating new database indexes, reducing initial app load times by 10%.",
      "Designed an employee recognition platform using React, Node.js, and PostgreSQL.",
      "Mentored junior engineers to foster team growth and productivity."
    ]
  },
  {
    "dates": "Sept 2018 – Jun 2021",
    "role": "Software Engineer",
    "org": "Williams-Sonoma, Inc. · San Francisco, CA",
    "bullets": [
      "Led a team in developing a JavaScript-based, self-service inventory stock check tool for business stakeholders, reducing friction between stakeholders and operations.",
      "Resolved critical application failures through root cause analysis, mitigating time-sensitive issues driving 5% revenue loss.",
      "Designed and implemented a tools platform using a Python backend, React, Docker, and Kubernetes.",
      "Migrated legacy Java controllers into maintainable Node.js microservices on Kubernetes, modernizing application architecture."
    ]
  },
  {
    "dates": "Jun 2017 – Aug 2018",
    "role": "Software Engineer",
    "org": "Pixured · Early-stage startup · Fremont, CA",
    "bullets": [
      "Optimized the app by detecting and fixing memory leaks, reducing crashes and memory usage by 30%."
    ]
  }
];

export const projects: Project[] = [
  {
    "name": "Indie video game",
    "description": "A commercially available game built and launched with artists, designers, and marketing.",
    "tools": "C++ · Unreal Engine 5"
  },
  {
    "name": "Team knowledge platform",
    "description": "Self-hosted document storage with a RAG pipeline that opens the team knowledge base to agents.",
    "tools": "AWS · S3 · RAG"
  },
  {
    "name": "AI feature workflow",
    "description": "Plans and writes feature implementations, with subagent review and evals on agent output.",
    "tools": "Agentic workflows · LLM integration"
  }
];

export const skills: { group: string; items: string[] }[] = [
  {
    "group": "Languages",
    "items": [
      "TypeScript",
      "JavaScript",
      "Python",
      "Java",
      "C++"
    ]
  },
  {
    "group": "Backend",
    "items": [
      "Node.js",
      "NestJS",
      "FastAPI",
      "Django",
      "REST APIs",
      "Microservices",
      "Distributed Systems"
    ]
  },
  {
    "group": "Frontend",
    "items": [
      "React",
      "HTML5",
      "CSS"
    ]
  },
  {
    "group": "Data and caching",
    "items": [
      "PostgreSQL",
      "Amazon Aurora",
      "Amazon RDS",
      "Amazon ElastiCache",
      "Redis"
    ]
  },
  {
    "group": "Infrastructure",
    "items": [
      "AWS",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Observability and Monitoring",
      "Git",
      "CI/CD"
    ]
  },
  {
    "group": "Engineering",
    "items": [
      "System Design",
      "Database Architecture",
      "Performance Optimization",
      "Agentic Workflows",
      "LLM Integration",
      "RAG"
    ]
  }
];

export const education: { title: string; detail: string }[] = [
  {
    "title": "Bachelor of Science in Software Engineering",
    "detail": "San Jose State University · San Jose, CA"
  },
  {
    "title": "AWS Certified Solutions Architect",
    "detail": "Certification"
  }
];
