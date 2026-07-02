import fs from "fs";
import path from "path";

type BrainHistoryEntry = {
  timestamp: string;
  summary: string;
  changes: Array<{
    file: string;
    type: "added" | "updated" | "removed";
  }>;
};

type BrainData = {
  project: {
    name: string;
    tagline: string;
    status: string;
    sourceOfTruth: string;
  };
  overview: {
    whatItDoes: string[];
    currentCapabilities: string[];
    deploymentTargets: string[];
  };
  architecture: {
    routes: string[];
    apiRoutes: string[];
    collections: string[];
    envVars: string[];
  };
  history: BrainHistoryEntry[];
  snapshots: {
    lastUpdated: string | null;
    fileHashes: Record<string, string>;
  };
};

export function getProjectBrain(): BrainData | null {
  const file = path.join(process.cwd(), "brain", "project-brain.json");
  if (!fs.existsSync(file)) return null;

  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as BrainData;
  } catch {
    return null;
  }
}
