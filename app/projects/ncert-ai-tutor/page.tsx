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
          <p>The pipeline retrieves up to 10 candidates, filters by the selected subject and sends at most four valid chunks to Groq (GPT-OSS 20B). If no valid chunks remain, it returns a fallback without a model call. Prompt grounding and sentinel detection provide additional safeguards, not a guarantee of accuracy.</p>
        </CaseStudySection>
        <CaseStudySection title="Debugging case: cross-platform retrieval">
          <p>Textbook paths stored during Windows ingestion used backslashes, but the deployed Linux environment interpreted them differently. The original path-based ChromaDB filter could miss the intended subject. I switched to post-retrieval validation and normalized path separators before extracting the filename.</p>
          <p>The trade-off is that filtering happens after similarity search, so some candidates are discarded and relevant chunks may be missed. The fix handles both Windows and Linux path formats without rebuilding the vector store.</p>
        </CaseStudySection>
        <CaseStudySection title="Scope and limitations">
          <p>This is a personal RAG project, not a fine-tuned model or an autonomous agent system. Retrieval quality depends on the extracted text and context. The current retrieval does not enforce a relevance-score threshold, and conversation memory is session-local.</p>
        </CaseStudySection>
      </main>
      <SiteFooter />
    </>
  );
}
