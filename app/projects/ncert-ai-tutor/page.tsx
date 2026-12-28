import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CaseStudyHeader, CaseStudySection, StackRow } from "@/components/CaseStudy";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "NCERT AI Tutor | Ayush Halpati",
  description: "A syllabus-grounded assistant for Class 10 Maths and Science, built around textbook retrieval.",
};

export default function ProjectPage() {
  const project = projects.find((item) => item.slug === "ncert-ai-tutor")!;
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <CaseStudyHeader eyebrow="RAG applications · Education" title="NCERT AI Tutor" tagline="A syllabus-grounded assistant for Class 10 Maths and Science, built around textbook retrieval."
          liveUrl={project.liveUrl} repoUrl={project.repoUrl} status={project.status} />
        <StackRow stack={project.stack} />
        <CaseStudySection title="Project overview">
          <p>I built a bilingual question-answering application to help students work with NCERT textbooks rather than rely solely on a general-purpose language model.</p>
        </CaseStudySection>
        <CaseStudySection title="Retrieval pipeline">
          <p>PDF loading → overlapping text chunks → MiniLM embeddings → ChromaDB similarity search → subject-filtered context → Groq answer generation. The Streamlit interface supports English and Hindi responses and conversation memory.</p>
        </CaseStudySection>
        <CaseStudySection title="Engineering decisions">
          <p>Subject-level filtering reduces cross-subject retrieval. Fallback handling helps when a question is outside the available textbook scope. These safeguards reduce unsupported answers but do not guarantee factual accuracy.</p>
        </CaseStudySection>
        <CaseStudySection title="Scope and limitations">
          <p>This is a personal RAG project, not a fine-tuned model or an autonomous agent system. Retrieval quality depends on the extracted text and relevant available context.</p>
        </CaseStudySection>
      </main>
      <SiteFooter />
    </>
  );
}
