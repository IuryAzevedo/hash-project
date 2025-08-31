import { Bucket, HashIndex, Page } from "./types";

function hashFunc(key: string, numBuckets: number): number {
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) % numBuckets;
  }
  return hash;
}

export function buildIndex(pages: Page[], tuplesPerBucket: number): HashIndex {
  const numRecords = pages.reduce((acc, p) => acc + p.words.length, 0);
  const numBuckets = Math.ceil(numRecords / tuplesPerBucket) + 1;

  const buckets: Bucket[] = Array.from({ length: numBuckets }, () => ({ entries: [] }));

  let collisions = 0;
  let overflow = 0;

  pages.forEach(page => {
    page.words.forEach(word => {
      const bucketIdx = hashFunc(word, numBuckets);
      const bucket = buckets[bucketIdx];

      if (bucket.entries.length >= tuplesPerBucket) {
        overflow++;
      } else if (bucket.entries.find(e => e.key === word)) {
        collisions++;
      }

      bucket.entries.push({ key: word, pageId: page.id });
    });
  });

  return {
    buckets,
    pageSize: pages[0].words.length,
    numBuckets,
    overflow,
    collisions
  };
}

export function searchWord(index: HashIndex, word: string): { found: boolean, pageId?: number } {
  const bucketIdx = hashFunc(word, index.numBuckets);
  const bucket = index.buckets[bucketIdx];
  const entry = bucket.entries.find(e => e.key === word);
  if (entry) {
    return { found: true, pageId: entry.pageId };
  }
  return { found: false };
}

export function tableScan(pages: Page[], word: string): { found: boolean, pageId?: number, cost: number } {
  let cost = 0;
  for (const page of pages) {
    cost++;
    if (page.words.includes(word)) {
      return { found: true, pageId: page.id, cost };
    }
  }
  return { found: false, cost };
}
