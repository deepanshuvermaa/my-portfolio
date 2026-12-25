export interface TechGroup {
  label: string;
  /** One line of proof from a shipped project. */
  note?: string;
  items: string[];
}

/** Model providers I've shipped against. Names double as logo keys. */
export const models = {
  note: "Ten providers behind one router in Pursuit of Next",
  items: ["Claude", "OpenAI", "Gemini", "Groq", "Ollama", "xAI", "Sarvam AI"],
};

// Agents first: it takes the wider column, so both cards wrap to the same height.
export const aiGroups: TechGroup[] = [
  {
    label: "Agents & retrieval",
    note: "35 MCP tools in Kravr, 3 retrievers fused per query in AutoRAG",
    items: ["MCP", "Agent orchestration", "LLM routing", "RAG", "FAISS", "Knowledge graphs", "Playwright", "UI automation"],
  },
  {
    label: "Voice",
    note: "1.3–1.8 s replies on live calls in TheAgency",
    items: ["Pipecat", "Deepgram", "ElevenLabs", "Whisper"],
  },
];

export const techGroups: TechGroup[] = [
  { label: "Backend", items: ["Python", "FastAPI", "Node.js", "TypeScript", "Hono", "Express", "Fastify", "Rust", "Kotlin", "tRPC", "Celery"] },
  { label: "Frontend & apps", items: ["React", "Next.js", "React Native", "Expo", "Electron", "Tauri", "Tailwind CSS", "Vite"] },
  { label: "Data", items: ["PostgreSQL", "Redis", "SQLite", "SQLCipher", "Drizzle", "Prisma", "Kysely", "Cloudflare D1"] },
  { label: "Cloud & ops", items: ["AWS", "GCP Cloud Run", "Railway", "Cloudflare", "Docker", "Terraform", "GitHub Actions", "Firebase"] },
];
