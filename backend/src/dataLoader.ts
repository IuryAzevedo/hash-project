import fs from "fs";
import { Page } from "./types";

export function loadData(filePath: string, pageSize: number): Page[] {
  const words = fs.readFileSync(filePath, "utf-8").split("\n").map(w => w.trim()).filter(Boolean);
  
  const pages: Page[] = [];
  let pageId = 0;

  for (let i = 0; i < words.length; i += pageSize) {
    pages.push({
      id: pageId++,
      words: words.slice(i, i + pageSize)
    });
  }

  return pages;
}
