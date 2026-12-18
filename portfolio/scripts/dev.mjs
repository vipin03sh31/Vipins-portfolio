// Adapt the preview host's Vite-style arguments to Next's dev CLI.
import { spawn } from "node:child_process";
const args = process.argv.slice(2).filter(x => x !== "--strictPort").map(x => x === "--host" ? "--hostname" : x);
const dev = spawn("next", ["dev", "--webpack", ...args], { stdio: "inherit" });
for (const signal of ["SIGTERM", "SIGINT"]) process.on(signal, () => dev.kill(signal));
dev.on("exit", code => process.exitCode = code ?? 0);
