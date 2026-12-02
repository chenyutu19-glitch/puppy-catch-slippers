// Puppy Catch Slippers — make.fun entry program (Node 22, standard library only).
// The entry for this bounty is the video post on X; this program simply
// validates POST.json (the post's address) and copies it to the output
// directory where the grader reads it. No network, no dependencies.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const postPath = join(root, "POST.json");

if (!existsSync(postPath)) {
  console.error("POST.json not found at the repository root");
  process.exit(1);
}

const post = JSON.parse(readFileSync(postPath, "utf8"));
const url = typeof post === "string" ? post : post.post;
const ok = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+/.test(url || "");
if (!ok) {
  console.error("POST.json must name a public X post URL, e.g. https://x.com/<handle>/status/<id>");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "POST.json");
copyFileSync(postPath, dest);
writeFileSync(join(outDir, "POST.url.txt"), url + "\n");
console.log("entry post:", url);
console.log("wrote:", dest);
