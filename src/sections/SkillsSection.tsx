import SectionDivider from "@/components/SectionDivider";
import SectionHeading from "@/components/SectionHeading";
import SectionHeadingPill from "@/components/SectionHeadingPill";
import SkillsBadge from "@/components/SkillsBadge";
import { Code } from "lucide-react";
import React from "react";

export default function SkillsSection() {
  return (
    <>
      <section className="w-full scroll-m-27.5" id="skills">
        <div className="container space-y-6 md:space-y-8">
          <SectionHeadingPill>
            <Code size={18} className="text-blue-400" />
            <p>Skills</p>
          </SectionHeadingPill>

          <SectionHeading subText="The stack I ship production systems with: backend services, AI agents and the frontends on top.">
            My Toolkit
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-zinc-800 border-dotted rounded-xl bg-zinc-950/20">
              <h4 className="text-xl font-semibold">Languages</h4>

              <div className="mt-4 flex items-center flex-wrap gap-3">
                <SkillsBadge icon="js">JavaScript</SkillsBadge>
                <SkillsBadge icon="ts">TypeScript</SkillsBadge>
                <SkillsBadge icon="cpp">C++</SkillsBadge>
                <SkillsBadge icon="python">Python</SkillsBadge>
              </div>
            </div>

            <div className="p-4 border border-zinc-800 border-dotted rounded-xl bg-zinc-950/20">
              <h4 className="text-xl font-semibold">Frameworks</h4>

              <div className="mt-4 flex items-center flex-wrap gap-3">
                <SkillsBadge icon="react">React</SkillsBadge>
                <SkillsBadge icon="django">Django</SkillsBadge>
                <SkillsBadge icon="drf">DRF</SkillsBadge>
                <SkillsBadge icon="fastapi">FastAPI</SkillsBadge>
                <SkillsBadge icon="tailwind">Tailwind CSS</SkillsBadge>
                <SkillsBadge icon="nextjs">Next.js</SkillsBadge>
                <SkillsBadge icon="streamlit">Streamlit</SkillsBadge>
              </div>
            </div>

            <div className="p-4 border border-zinc-800 border-dotted rounded-xl bg-zinc-950/20">
              <h4 className="text-xl font-semibold">AI / LLM</h4>

              <div className="mt-4 flex items-center flex-wrap gap-3">
                <SkillsBadge icon="langchain">LangChain</SkillsBadge>
                <SkillsBadge icon="langgraph">LangGraph</SkillsBadge>
                <SkillsBadge icon="tensorflow">TensorFlow</SkillsBadge>
                <SkillsBadge icon="ollama">Ollama</SkillsBadge>
                <SkillsBadge icon="rag">RAG &amp; Evals</SkillsBadge>
                <SkillsBadge icon="mediapipe">MediaPipe</SkillsBadge>
                <SkillsBadge icon="opencv">OpenCV</SkillsBadge>
                <SkillsBadge icon="claude">Claude Code</SkillsBadge>
                <SkillsBadge icon="openai">Codex CLI</SkillsBadge>
                <SkillsBadge icon="mcp">MCP</SkillsBadge>
              </div>
            </div>

            <div className="p-4 border border-zinc-800 border-dotted rounded-xl bg-zinc-950/20">
              <h4 className="text-xl font-semibold">Database</h4>

              <div className="mt-4 flex items-center flex-wrap gap-3">
                <SkillsBadge icon="mongodb">MongoDB</SkillsBadge>
                <SkillsBadge icon="postgre">PostgreSQL</SkillsBadge>
                <SkillsBadge icon="supabase">Supabase</SkillsBadge>
                <SkillsBadge icon="firebase">Firebase</SkillsBadge>
                <SkillsBadge icon="prisma">Prisma</SkillsBadge>
              </div>
            </div>

            <div className="p-4 border border-zinc-800 border-dotted rounded-xl bg-zinc-950/20 md:col-span-2">
              <h4 className="text-xl font-semibold">Tools</h4>

              <div className="mt-4 flex items-center flex-wrap gap-3">
                <SkillsBadge icon="git">Git</SkillsBadge>
                <SkillsBadge icon="github">GitHub</SkillsBadge>
                <SkillsBadge icon="docker">Docker</SkillsBadge>
                <SkillsBadge icon="aws">AWS</SkillsBadge>
                <SkillsBadge icon="figma">Figma</SkillsBadge>
                <SkillsBadge icon="vercel">Vercel</SkillsBadge>
                <SkillsBadge icon="npm">npm</SkillsBadge>
                <SkillsBadge icon="bun">Bun</SkillsBadge>
                <SkillsBadge icon="vscode">VS Code</SkillsBadge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />
    </>
  );
}
