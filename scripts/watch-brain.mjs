import fs from "fs";
import path from "path";
import { spawn } from "child_process";

const root = process.cwd();
const trackedDirs = ["app", "components", "lib", "hooks", "functions", "public"];

function runUpdate() {
  const child = spawn(process.execPath, [path.join(root, "scripts", "update-brain.mjs")], {
    stdio: "inherit"
  });

  child.on("error", (error) => {
    console.error("Brain watcher failed to update:", error);
  });
}

function watchDir(dir) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) return;

  fs.watch(full, { recursive: true }, (_eventType, filename) => {
    if (!filename) return;
    if (filename.includes("brain")) return;
    console.log(`Detected change in ${dir}/${filename}`);
    runUpdate();
  });
}

console.log("Starting MindRecover brain watcher...");
runUpdate();
trackedDirs.forEach(watchDir);
