import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const contentDir = path.join(process.cwd(), "content");

export async function ensureContentDir() {
  await mkdir(contentDir, { recursive: true });
}

export function getContentPath(fileName: string) {
  return path.join(contentDir, fileName);
}

export async function readJsonFile<T>(fileName: string): Promise<T | null> {
  try {
    const filePath = getContentPath(fileName);
    const contents = await readFile(filePath, "utf8");
    return JSON.parse(contents) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return null;
    }

    throw error;
  }
}

export async function writeJsonFile<T>(fileName: string, value: T) {
  await ensureContentDir();
  const filePath = getContentPath(fileName);
  await writeFile(filePath, JSON.stringify(value, null, 2), "utf8");
}
