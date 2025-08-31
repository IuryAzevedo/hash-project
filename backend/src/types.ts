export interface Page {
  id: number;
  words: string[];
}

export interface BucketEntry {
  key: string;
  pageId: number;
}

export interface Bucket {
  entries: BucketEntry[];
}

export interface HashIndex {
  buckets: Bucket[];
  pageSize: number;
  numBuckets: number;
  overflow: number;
  collisions: number;
}
