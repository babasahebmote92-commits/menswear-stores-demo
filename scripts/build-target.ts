import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const APP_DEMO_DIR = path.join(ROOT, "src", "app", "demo");
const DISABLED_DEMO_DIR = path.join(ROOT, ".demo-routes-disabled");
const OUT_DIR = path.join(ROOT, "out");
const NEXT_TYPES_DIR = path.join(ROOT, ".next", "types");

const mode = process.env.NEXT_PUBLIC_APP_MODE === "production" ? "production" : "demo";
const storeSlug = process.env.NEXT_PUBLIC_STORE_SLUG || "";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "";

console.log(
  `\n=== Building target: mode=${mode}${storeSlug ? ` store=${storeSlug}` : ""}${basePath ? ` basePath=${basePath}` : ""} ===`
);

// 1. Always run content & scope-lock validator first
execSync("npx tsx scripts/validate-content.ts", { stdio: "inherit" });

// 2. Clean stale output and generated route types
fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.rmSync(NEXT_TYPES_DIR, { recursive: true, force: true });

let movedDemo = false;

try {
  // 3. In production mode, physically isolate src/app/demo so /demo/* is excluded (404)
  //    and Next.js 15 output:"export" does not require dummy generateStaticParams.
  if (mode === "production") {
    if (fs.existsSync(DISABLED_DEMO_DIR)) {
      throw new Error(
        `Temporary directory ${DISABLED_DEMO_DIR} already exists. Please inspect and restore src/app/demo before building.`
      );
    }
    if (fs.existsSync(APP_DEMO_DIR)) {
      fs.renameSync(APP_DEMO_DIR, DISABLED_DEMO_DIR);
      movedDemo = true;
    }
  }

  // 4. Execute Next.js static export
  execSync("npx next build", {
    stdio: "inherit",
    env: process.env,
  });

  // 5. Verify post-build invariants
  if (mode === "production") {
    if (fs.existsSync(path.join(OUT_DIR, "demo"))) {
      throw new Error("FAIL: out/demo unexpectedly exists in production export.");
    }
    console.log("Verified: out/demo physically excluded from production build (404).");
  }

  if (basePath) {
    fs.writeFileSync(path.join(OUT_DIR, ".nojekyll"), "");
    console.log("Verified: out/.nojekyll written for subpath static hosting.");
  }
} finally {
  // Always restore src/app/demo cleanly
  if (movedDemo && fs.existsSync(DISABLED_DEMO_DIR)) {
    fs.renameSync(DISABLED_DEMO_DIR, APP_DEMO_DIR);
  }
}
