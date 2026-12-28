import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Skills } from "@/components/Skills";
import { AskAyush } from "@/components/AskAyush";
import { About } from "@/components/About";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: "Ayush Halpati | Applied AI & Full-Stack Developer",
    description: "AI-powered applications, RAG assistants, LLM integrations and full-stack software.",
    url: "/",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <FeaturedProjects />
        <Experience />
        <Skills />
        <AskAyush />
        <About />
      </main>
      <SiteFooter />
    </>
  );
}
