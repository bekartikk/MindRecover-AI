import fs from "fs";
import path from "path";
import crypto from "crypto";

const root = process.cwd();
const brainDir = path.join(root, "brain");
const brainJsonPath = path.join(brainDir, "project-brain.json");
const brainMdPath = path.join(brainDir, "memory.md");
const envExamplePath = path.join(root, ".env.example");

const trackedRoots = ["app", "components", "lib", "hooks", "functions", "public"];

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function walk(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else {
      results.push(full);
    }
  }

  return results;
}

function rel(file) {
  return path.relative(root, file).replace(/\\/g, "/");
}

function fileHash(file) {
  const content = fs.readFileSync(file);
  return crypto.createHash("sha1").update(content).digest("hex");
}

function readJson(file, fallback) {
  if (!fs.existsSync(file)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function extractRoutes(files) {
  return files
    .filter((file) => file.includes(`${path.sep}app${path.sep}`) && file.endsWith(`${path.sep}page.tsx`))
    .map((file) =>
      rel(file)
        .replace(/^app\//, "/")
        .replace(/\/page\.tsx$/, "")
        .replace(/\(auth\)\//g, "")
        .replace(/\(protected\)\//g, "")
        .replace(/\/$/, "") || "/"
    )
    .sort();
}

function extractApiRoutes(files) {
  return files
    .filter((file) => file.includes(`${path.sep}app${path.sep}api${path.sep}`) && file.endsWith(`${path.sep}route.ts`))
    .map((file) => rel(file).replace(/^app\//, "/").replace(/\/route\.ts$/, ""))
    .sort();
}

function extractCollections() {
  const file = path.join(root, "lib", "firestore-collections.ts");
  if (!fs.existsSync(file)) return [];

  const text = fs.readFileSync(file, "utf8");
  return [...text.matchAll(/:\s*"([^"]+)"/g)].map((match) => match[1]);
}

function extractEnvVars() {
  if (!fs.existsSync(envExamplePath)) return [];
  return fs
    .readFileSync(envExamplePath, "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((line) => !line.startsWith("#"))
    .map((line) => line.split("=")[0]);
}

function summarizeCapabilities(files) {
  const capabilities = [];
  const has = (needle) => files.some((file) => rel(file).includes(needle));

  if (has("app/(auth)")) capabilities.push("Authentication pages and secure account flows");
  if (has("components/onboarding")) capabilities.push("Animated onboarding and adaptive intake experience");
  if (has("components/chat")) capabilities.push("Global AI recovery coach chat interface");
  if (has("components/app/dashboard-widgets")) capabilities.push("Dashboard analytics, charts, and streak tracking");
  if (has("app/api/ai")) capabilities.push("AI API routes for plan generation, chat, and plan adaptation");
  if (has("components/support/emergency-support-view")) capabilities.push("Emergency support and crisis escalation UX");
  if (has("hooks/use-voice-input")) capabilities.push("Voice input scaffolding for intake and chat");
  if (has("public/sw.js")) capabilities.push("PWA service worker and installable app foundation");

  return capabilities;
}

function buildHistory(previousHashes, currentHashes) {
  const changed = [];
  const currentEntries = Object.entries(currentHashes);

  for (const [file, hash] of currentEntries) {
    if (!previousHashes[file]) {
      changed.push({ file, type: "added" });
    } else if (previousHashes[file] !== hash) {
      changed.push({ file, type: "updated" });
    }
  }

  for (const file of Object.keys(previousHashes)) {
    if (!currentHashes[file]) {
      changed.push({ file, type: "removed" });
    }
  }

  return changed;
}

ensureDir(brainDir);

const previousBrain = readJson(brainJsonPath, {
  project: {
    name: "MindRecover AI",
    tagline: "AI-powered recovery and mental wellness web application",
    status: "active-development",
    sourceOfTruth: "This file is auto-updated by scripts/update-brain.mjs"
  },
  overview: {
    whatItDoes: [],
    currentCapabilities: [],
    deploymentTargets: []
  },
  architecture: {
    routes: [],
    apiRoutes: [],
    collections: [],
    envVars: []
  },
  history: [],
  snapshots: {
    lastUpdated: null,
    fileHashes: {}
  }
});

const files = trackedRoots.flatMap((dir) => walk(path.join(root, dir)));
const hashes = Object.fromEntries(files.map((file) => [rel(file), fileHash(file)]));
const changes = buildHistory(previousBrain.snapshots.fileHashes ?? {}, hashes);
const routes = extractRoutes(files);
const apiRoutes = extractApiRoutes(files);
const collections = extractCollections();
const envVars = extractEnvVars();
const capabilities = summarizeCapabilities(files);
const now = new Date().toISOString();

const historyEntry = {
  timestamp: now,
  summary:
    changes.length === 0
      ? "Brain refresh with no code changes detected."
      : `Detected ${changes.length} change(s): ${changes
          .slice(0, 8)
          .map((change) => `${change.type} ${change.file}`)
          .join(", ")}`,
  changes
};

const nextBrain = {
  ...previousBrain,
  overview: {
    whatItDoes: [
      "Supports addiction recovery, anxiety, depression, panic, burnout, stress, loneliness, and harmful routines",
      "Provides onboarding, AI intake, adaptive recovery planning, analytics, AI chat, privacy controls, and emergency support",
      "Uses Next.js App Router, TypeScript, Tailwind, Framer Motion, Firebase, and OpenAI scaffolding"
    ],
    currentCapabilities: capabilities,
    deploymentTargets: ["Vercel", "Firebase Hosting", "Firebase Authentication", "Firestore", "Firebase Storage", "Firebase Functions"]
  },
  architecture: {
    routes,
    apiRoutes,
    collections,
    envVars
  },
  history: [historyEntry, ...(previousBrain.history ?? [])].slice(0, 40),
  snapshots: {
    lastUpdated: now,
    fileHashes: hashes
  }
};

fs.writeFileSync(brainJsonPath, JSON.stringify(nextBrain, null, 2));

const markdown = `# MindRecover AI Brain

Last updated: ${now}

## What this website does

${nextBrain.overview.whatItDoes.map((item) => `- ${item}`).join("\n")}

## Current capabilities

${nextBrain.overview.currentCapabilities.map((item) => `- ${item}`).join("\n") || "- No capabilities detected yet"}

## Main routes

${routes.map((item) => `- ${item}`).join("\n") || "- No routes found"}

## API routes

${apiRoutes.map((item) => `- ${item}`).join("\n") || "- No API routes found"}

## Firestore collections

${collections.map((item) => `- ${item}`).join("\n") || "- No collections found"}

## Environment variables

${envVars.map((item) => `- ${item}`).join("\n") || "- No env vars found"}

## Latest changes

${historyEntry.changes.length ? historyEntry.changes.map((item) => `- ${item.type}: ${item.file}`).join("\n") : "- No changes detected in this refresh"}
`;

fs.writeFileSync(brainMdPath, markdown);

console.log(`Brain updated at ${now}`);
