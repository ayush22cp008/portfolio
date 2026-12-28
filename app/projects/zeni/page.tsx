import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CaseStudyHeader, CaseStudySection, StackRow } from "@/components/CaseStudy";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "ZENI — AI Thinking Partner | Ayush Halpati",
  description: "A structured thinking workspace with streamed chat and prompt generation for AI-assisted development.",
};

export default function ProjectPage() {
  const project = projects.find((item) => item.slug === "zeni")!;
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <CaseStudyHeader eyebrow="GenAI applications · Developer workflows" title="ZENI — AI Thinking Partner" tagline="A structured thinking workspace with streamed chat and prompt generation for AI-assisted development."
          liveUrl={project.liveUrl} repoUrl={project.repoUrl} status={project.status} />
        <StackRow stack={project.stack} />
        <CaseStudySection title="Project overview">
          <p>I created a workspace for turning developer brainstorming into structured goals, tasks and next steps, and preparing prompts for coding assistants.</p>
        </CaseStudySection>
        <CaseStudySection title="Application architecture">
          <p>React and Vite power the interface. Project-aware system prompts guide streamed chat; structured JSON is parsed into actionable sections. Local mode uses Ollama and the hosted demo uses Groq.</p>
        </CaseStudySection>
        <CaseStudySection title="Engineering decisions">
          <p>A Vercel serverless proxy handles the cloud model requests so the Groq API key stays on the server. The local mode supports an Ollama workflow; cloud requests are sent to the provider.</p>
        </CaseStudySection>
        <CaseStudySection title="Scope and limitations">
          <p>ZENI prepares prompts and helps organize developer decisions. It does not autonomously execute code or orchestrate multiple agents. Hosted model availability and rate limits depend on the provider.</p>
        </CaseStudySection>
      </main>
      <SiteFooter />
    </>
  );
}
