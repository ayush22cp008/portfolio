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
          <p>A Vercel serverless proxy handles cloud model requests using a server-side key and pins GPT-OSS 20B. This avoids shipping the API key to the browser. The local mode uses Ollama; cloud requests are sent to Groq.</p>
        </CaseStudySection>
        <CaseStudySection title="Debugging case: model availability">
          <p>The project documentation records a 400 response caused by a retired Groq model identifier. The cloud configuration was updated to a supported model; the current proxy fixes the model identifier on the server.</p>
          <p>Local and cloud inference remain separate modes. The trade-off is that a hosted demo depends on provider availability and quota, while local inference requires an installed model and local runtime.</p>
        </CaseStudySection>
        <CaseStudySection title="Scope and limitations">
          <p>ZENI prepares prompts and helps organize developer decisions. It does not autonomously execute code or orchestrate multiple agents. Hosted model availability and rate limits depend on the provider; keeping the key server-side is not the same as authenticating or rate-limiting public proxy requests.</p>
        </CaseStudySection>
      </main>
      <SiteFooter />
    </>
  );
}
