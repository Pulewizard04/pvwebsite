import { access, cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const source = resolve("portfolio-projects");
const destination = resolve("public/portfolio-projects");

try {
  await access(source);
} catch {
  throw new Error(`Portfolio source folder is missing: ${source}`);
}

await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
await cp(source, destination, { recursive: true, force: true });
