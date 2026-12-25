import {
  AudioLines,
  Bot,
  Cloud,
  Database,
  Drama,
  FileSearch,
  KeyRound,
  Languages,
  LockKeyhole,
  Route,
  ScanSearch,
  ScanText,
  Waypoints,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  siAndroid,
  siAnthropic,
  siCelery,
  siCheerio,
  siClaude,
  siCloudflare,
  siCloudflareworkers,
  siDeepgram,
  siDocker,
  siDrizzle,
  siElectron,
  siElevenlabs,
  siExcalidraw,
  siExpo,
  siExpress,
  siFastapi,
  siFastify,
  siFfmpeg,
  siFirebase,
  siFlutter,
  siGithubactions,
  siGithubpages,
  siGooglechrome,
  siGooglecloud,
  siGooglegemini,
  siHono,
  siJavascript,
  siKotlin,
  siMediapipe,
  siModelcontextprotocol,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siPandas,
  siPipecat,
  siPostgresql,
  siPrisma,
  siPython,
  siRailway,
  siReact,
  siRedis,
  siRust,
  siSelenium,
  siSqlite,
  siTailwindcss,
  siTauri,
  siTensorflow,
  siTerraform,
  siTrpc,
  siTypescript,
  siVite,
  siVitest,
} from "simple-icons";
import { cn } from "@/lib/utils";

type Brand = { path: string; hex: string; evenodd?: boolean };

// simple-icons carries no OpenAI, Groq or xAI marks. These are LobeHub's (MIT), on the same 24px grid.
const openai: Brand = {
  hex: "000000",
  evenodd: true,
  path: "M21.55 10.004a5.416 5.416 0 00-.478-4.501c-1.217-2.09-3.662-3.166-6.05-2.66A5.59 5.59 0 0010.831 1C8.39.995 6.224 2.546 5.473 4.838A5.553 5.553 0 001.76 7.496a5.487 5.487 0 00.691 6.5 5.416 5.416 0 00.477 4.502c1.217 2.09 3.662 3.165 6.05 2.66A5.586 5.586 0 0013.168 23c2.443.006 4.61-1.546 5.361-3.84a5.553 5.553 0 003.715-2.66 5.488 5.488 0 00-.693-6.497v.001zm-8.381 11.558a4.199 4.199 0 01-2.675-.954c.034-.018.093-.05.132-.074l4.44-2.53a.71.71 0 00.364-.623v-6.176l1.877 1.069c.02.01.033.029.036.05v5.115c-.003 2.274-1.87 4.118-4.174 4.123zM4.192 17.78a4.059 4.059 0 01-.498-2.763c.032.02.09.055.131.078l4.44 2.53c.225.13.504.13.73 0l5.42-3.088v2.138a.068.068 0 01-.027.057L9.9 19.288c-1.999 1.136-4.552.46-5.707-1.51h-.001zM3.023 8.216A4.15 4.15 0 015.198 6.41l-.002.151v5.06a.711.711 0 00.364.624l5.42 3.087-1.876 1.07a.067.067 0 01-.063.005l-4.489-2.559c-1.995-1.14-2.679-3.658-1.53-5.63h.001zm15.417 3.54l-5.42-3.088L14.896 7.6a.067.067 0 01.063-.006l4.489 2.557c1.998 1.14 2.683 3.662 1.529 5.633a4.163 4.163 0 01-2.174 1.807V12.38a.71.71 0 00-.363-.623zm1.867-2.773a6.04 6.04 0 00-.132-.078l-4.44-2.53a.731.731 0 00-.729 0l-5.42 3.088V7.325a.068.068 0 01.027-.057L14.1 4.713c2-1.137 4.555-.46 5.707 1.513.487.833.664 1.809.499 2.757h.001zm-11.741 3.81l-1.877-1.068a.065.065 0 01-.036-.051V6.559c.001-2.277 1.873-4.122 4.181-4.12.976 0 1.92.338 2.671.954-.034.018-.092.05-.131.073l-4.44 2.53a.71.71 0 00-.365.623l-.003 6.173v.002zm1.02-2.168L12 9.25l2.414 1.375v2.75L12 14.75l-2.415-1.375v-2.75z",
};
const groq: Brand = {
  hex: "F55036",
  evenodd: true,
  path: "M12.036 2c-3.853-.035-7 3-7.036 6.781-.035 3.782 3.055 6.872 6.908 6.907h2.42v-2.566h-2.292c-2.407.028-4.38-1.866-4.408-4.23-.029-2.362 1.901-4.298 4.308-4.326h.1c2.407 0 4.358 1.915 4.365 4.278v6.305c0 2.342-1.944 4.25-4.323 4.279a4.375 4.375 0 01-3.033-1.252l-1.851 1.818A7 7 0 0012.029 22h.092c3.803-.056 6.858-3.083 6.879-6.816v-6.5C18.907 4.963 15.817 2 12.036 2z",
};
const xai: Brand = {
  hex: "000000",
  evenodd: true,
  path: "M6.469 8.776L16.512 23h-4.464L2.005 8.776H6.47zm-.004 7.9l2.233 3.164L6.467 23H2l4.465-6.324zM22 2.582V23h-3.659V7.764L22 2.582zM22 1l-9.952 14.095-2.233-3.163L17.533 1H22z",
};

// Keys are lower-case names with any trailing version number dropped ("React 19" -> "react").
// Concepts and tools without a brand mark get a line icon.
const logos: Record<string, Brand | LucideIcon> = {
  claude: siClaude,
  anthropic: siAnthropic,
  openai,
  gemini: siGooglegemini,
  groq,
  ollama: siOllama,
  xai,
  "sarvam ai": Languages,
  pipecat: siPipecat,
  deepgram: siDeepgram,
  elevenlabs: siElevenlabs,
  whisper: AudioLines,
  "whisper.cpp": AudioLines,
  "whisper-rs": AudioLines,
  mcp: siModelcontextprotocol,
  "model context protocol": siModelcontextprotocol,
  "llm routing": Route,
  "llm router": Route,
  "llm agents": Bot,
  "agent orchestration": Workflow,
  rag: FileSearch,
  faiss: ScanSearch,
  networkx: Waypoints,
  "knowledge graphs": Waypoints,
  playwright: Drama,
  selenium: siSelenium,
  "ui automation": siAndroid,
  android: siAndroid,
  mediapipe: siMediapipe,
  tensorflow: siTensorflow,
  "tesseract.js": ScanText,
  python: siPython,
  fastapi: siFastapi,
  "node.js": siNodedotjs,
  typescript: siTypescript,
  javascript: siJavascript,
  express: siExpress,
  hono: siHono,
  fastify: siFastify,
  rust: siRust,
  kotlin: siKotlin,
  trpc: siTrpc,
  celery: siCelery,
  cheerio: siCheerio,
  react: siReact,
  "react native": siReact,
  "next.js": siNextdotjs,
  expo: siExpo,
  electron: siElectron,
  tauri: siTauri,
  flutter: siFlutter,
  "tailwind css": siTailwindcss,
  vite: siVite,
  "vite pwa": siVite,
  "chrome extensions": siGooglechrome,
  "chrome extensions mv3": siGooglechrome,
  excalidraw: siExcalidraw,
  postgresql: siPostgresql,
  redis: siRedis,
  "redis streams": siRedis,
  sqlite: siSqlite,
  sqlcipher: LockKeyhole,
  drizzle: siDrizzle,
  "drizzle orm": siDrizzle,
  prisma: siPrisma,
  kysely: Database,
  indexeddb: Database,
  pandas: siPandas,
  aws: Cloud,
  "gcp cloud run": siGooglecloud,
  "google cloud": siGooglecloud,
  railway: siRailway,
  cloudflare: siCloudflare,
  "cloudflare d1": siCloudflare,
  "durable objects": siCloudflareworkers,
  docker: siDocker,
  terraform: siTerraform,
  "github actions": siGithubactions,
  "github pages": siGithubpages,
  firebase: siFirebase,
  "firebase auth": siFirebase,
  vitest: siVitest,
  ffmpeg: siFfmpeg,
  "oauth 2.1 pkce": KeyRound,
};

export const logoKey = (name: string) => name.toLowerCase().replace(/\s+\d+(\.\d+)*$/, "");

/** WCAG relative luminance of a 6-digit hex colour. */
export function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Near-black marks follow the text colour; near-white ones (Drizzle lime, JS yellow) go mono on light paper.
function tone(hex: string) {
  const l = luminance(hex);
  if (l < 0.06) return "text-foreground";
  if (l > 0.62) return "text-foreground dark:text-(--brand)";
  return "text-(--brand)";
}

export function TechLogo({ name, size = 16, className }: { name: string; size?: number; className?: string }) {
  const logo = logos[logoKey(name)];
  if (!logo) return null;
  if (typeof logo !== "object" || !("path" in logo)) {
    const Icon = logo as LucideIcon;
    return <Icon size={size} strokeWidth={1.75} aria-hidden className={cn("shrink-0 text-muted", className)} />;
  }
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden
      className={cn("shrink-0", tone(logo.hex), className)}
      style={{ "--brand": `#${logo.hex}` } as React.CSSProperties}
    >
      <path d={logo.path} fillRule={logo.evenodd ? "evenodd" : undefined} />
    </svg>
  );
}

/** `onCard` flips the fill for chips that sit on a card-coloured panel. */
export function TechChip({ name, onCard = false }: { name: string; onCard?: boolean }) {
  return (
    <li
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] text-muted has-[svg]:pl-2.5",
        onCard ? "bg-elevated" : "bg-card",
      )}
      translate="no"
    >
      <TechLogo name={name} size={14} />
      {name}
    </li>
  );
}
