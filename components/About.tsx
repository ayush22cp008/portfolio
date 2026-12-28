export function About() {
  return (
    <section id="about" className="border-b border-[#111111]/15 bg-[#F9F8F6]">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#0047FF]">
              SECTION // 05 — ABOUT
            </span>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-5xl">
              HOW I <br /> BUILD SOFTWARE
            </h2>
            <div className="mt-8 border-l-2 border-[#0047FF] pl-4 text-xs font-bold uppercase tracking-wider text-[#555555]">
              PRACTICAL BUILDING / FAST LEARNING / CONTINUOUS IMPROVEMENT
            </div>
          </div>

          <div className="border border-[#111111] bg-white p-8 shadow-[8px_8px_0px_0px_#111111] sm:p-10">
            <div className="space-y-6 text-base leading-relaxed text-[#333333]">
              <p>
                I am a 2026 Computer Engineering graduate with hands-on project experience building full-stack and AI-powered applications. I enjoy connecting user interfaces, APIs, databases and LLMs to solve practical problems.
              </p>
              <p>
                My projects include a RAG-based educational tutor, an LLM-powered thinking partner and AI-enabled business workflows using Python, LangChain, React, Next.js, Groq and Gemini APIs. My AI/ML internship also involved deploying a computer vision model in an Android application.
              </p>
              <p>
                I am seeking entry-level software roles focused on Applied AI, GenAI and full-stack engineering. I take responsibility for technical decisions, debugging and validation, using AI tools to support implementation. I am familiar with agentic AI concepts and LangGraph and am developing practical experience with them.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
