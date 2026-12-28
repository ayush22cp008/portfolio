// Foundational agentic concepts are listed separately from project-proven skills. The portfolio itself uses bounded tool calling; this is not evidence of LangGraph or multi-agent production implementation.
export const profile = {
  name: "Ayush Halpati",
  tagline: "Junior Software Developer | Applied AI & GenAI Applications",
  grad: "B.Tech Computer Engineering, BVM Engineering College, Anand — 2026",
  location: "Navsari, Gujarat, India",
  relocate: ["Across India", "Remote"],
  github: "https://github.com/ayush22cp008",
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  category: "Full-Stack" | "GenAI" | "Computer Vision";
  liveUrl?: string;
  repoUrl: string;
  featured: boolean;
  status: string;
};

export const projects: Project[] = [
  {
    slug: "ncert-ai-tutor",
    name: "NCERT AI Tutor",
    tagline: "RAG-based bilingual tutor for Class 10 Maths and Science with subject filtering and fallback handling.",
    description:
      "A retrieval-augmented tutor using PDF ingestion, overlapping chunks, MiniLM embeddings, ChromaDB similarity search, subject filtering, conversation memory and Groq answer generation. Fallback handling reduces out-of-syllabus answers but does not guarantee correctness.",
    stack: ["Python", "LangChain", "ChromaDB", "Groq API", "Streamlit", "RAG", "Embeddings"],
    category: "GenAI",
    liveUrl: "https://ncert-ai-tutor-appdhcgh4agx3ppbvxt4y7j.streamlit.app/",
    repoUrl: "https://github.com/ayush22cp008/NCERT-AI-Tutor",
    featured: true,
    status: "Personal project",
  },
  {
    slug: "zeni",
    name: "ZENI",
    tagline: "LLM-powered thinking workspace with streaming chat, structured outputs and local/cloud model modes.",
    description:
      "A developer thinking workspace with project-aware prompts, streamed responses, structured goal/task extraction, local Ollama and cloud Groq modes through a server-side API proxy.",
    stack: ["React", "Vite", "Tailwind CSS", "Groq API", "Ollama", "Vercel", "Serverless Functions"],
    category: "GenAI",
    liveUrl: "https://zeni-thinking-partner.vercel.app/",
    repoUrl: "https://github.com/ayush22cp008/ZENI-thinking-partner",
    featured: true,
    status: "Personal project",
  },
  {
    slug: "tableflow",
    name: "TableFlow",
    tagline: "AI-enabled restaurant operations SaaS with role-based workflows, live updates and Gemini menu insights.",
    description:
      "A restaurant operations application covering staff roles, digital ordering, seat-level table allocation, reservations, billing and Gemini-powered menu insights and demand estimates.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Gemini API", "Supabase Realtime", "Row-Level Security", "Resend", "Vercel"],
    category: "Full-Stack",
    liveUrl: "https://table-flow-nu.vercel.app",
    repoUrl: "https://github.com/ayush22cp008/TableFlow",
    featured: true,
    status: "VibeAthon 6.0 — Top 60 among 800+ participants",
  },
  {
    slug: "deliveryproof",
    name: "DeliveryProof",
    tagline: "Full-stack logistics workflow for chronological delivery evidence and review.",
    description:
      "An evidence-first logistics workflow with Company, Driver and Reviewer roles. It captures trip events in a chronological timeline and uses Groq API to generate evidence summaries.",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Groq API", "Vercel"],
    category: "Full-Stack",
    liveUrl: "https://deliveryproofhackathon.vercel.app",
    repoUrl: "https://github.com/ayush22cp008/DeliveryProof_hackathon",
    featured: true,
    status: "AI Builders Hackathon — Results announced",
  },
  {
    slug: "mechanical-part-detection",
    name: "Mechanical Part Detection",
    tagline: "MechVision internship: real-time mechanical part segmentation in a Unity Android AR application.",
    description:
      "YOLOv8 Nano segmentation trained on approximately 6,000 images across 25 part classes, exported to ONNX and deployed with Unity Sentis in an Android AR application. DINOv2 was used for dataset optimization, not runtime inference.",
    stack: ["YOLOv8", "ONNX", "Unity", "Unity Sentis", "AR Foundation", "ARCore", "Python"],
    category: "Computer Vision",
    repoUrl: "https://github.com/ayush22cp008/AI-Based-Mechanical-Part-Detection",
    featured: false,
    status: "Internship project",
  },
];

export const skillGroups = [
  { label: "GenAI & LLM Applications", items: ["RAG", "LangChain", "LLM API Integration", "Prompt Engineering", "Structured Outputs", "Embeddings", "ChromaDB", "Document Retrieval", "Groq API", "Gemini API", "Ollama"] },
  { label: "Full-Stack Development", items: ["Python", "TypeScript", "JavaScript", "React", "Next.js", "HTML", "CSS", "Tailwind CSS", "REST APIs", "API Routes", "Serverless Functions"] },
  { label: "Data & Tools", items: ["SQL", "PostgreSQL", "Supabase", "Authentication", "Supabase Realtime", "Row-Level Security", "Git", "GitHub", "Vercel", "Streamlit"] },
  { label: "Computer Vision & Deployment", items: ["YOLOv8", "ONNX", "Unity", "Unity Sentis", "AR Foundation", "ARCore"] },
];

// Foundational knowledge; not evidence of implementation or professional experience.
export const foundationalKnowledge = [
  "LangGraph", "Tool Calling", "AI Agents", "Multi-Agent Systems", "Human-in-the-Loop Workflows",
];
