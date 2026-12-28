import Image from "next/image";
import { MapPin, ArrowDownRight, FileDown } from "lucide-react";
import { profile } from "@/lib/data";

export function Hero() {
  return (
    <section className="border-b border-[#111111]/15 bg-[#F9F8F6]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111111]/15 pb-6 text-xs font-semibold uppercase tracking-wider text-[#555555]">
          <div className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#0047FF]" />
            <span>APPLIED AI / SOFTWARE DEVELOPMENT</span>
          </div>
          <div className="text-right"><span>{profile.grad}</span></div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="animate-fade-up">
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#111111] sm:text-6xl lg:text-7xl">
              APPLIED AI &amp; <br />
              <span className="text-[#0047FF]">GENAI</span> <br />
              DEVELOPER.
            </h1>

            <p className="mt-8 max-w-xl text-lg font-normal leading-relaxed text-[#444444] sm:text-xl">
              I am a full-stack developer building AI-powered applications, RAG-based assistants and full-stack software. My projects combine LLM APIs, retrieval systems, Python, React, Next.js and databases to solve practical problems.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-[#555555]">
              <MapPin size={16} className="text-[#0047FF]" />
              <span className="font-medium text-[#111111]">{profile.location}</span>
              <span className="text-[#999999]">/</span>
              <span>Open to entry-level roles, relocation across India and remote work</span>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#work" className="group inline-flex items-center gap-2.5 rounded-none border border-[#111111] bg-[#111111] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:border-[#0047FF] hover:bg-[#0047FF]">
                <span>Explore Projects</span>
                <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a href={profile.resumePath} download={profile.resumeFilename} className="inline-flex items-center gap-2 rounded-none border border-[#111111] bg-transparent px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#111111] transition-all hover:border-[#0047FF] hover:bg-[#0047FF] hover:text-white">
                <FileDown size={15} />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <div className="relative animate-fade-up [animation-delay:150ms] lg:pl-6">
            <div className="border border-[#111111] bg-white p-3 shadow-[8px_8px_0px_0px_#111111]">
              <div className="overflow-hidden bg-[#E2DDD5]">
                <Image src="/images/hero.png" alt={`${profile.name} working at a laptop`} width={900} height={1100} priority className="h-full w-full object-cover grayscale contrast-110 transition-all duration-500 hover:grayscale-0" />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#111111]/15 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[#555555]">
                <span>FIG. 01 / AYUSH HALPATI</span>
                <span className="text-[#0047FF]">OPEN TO WORK</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
