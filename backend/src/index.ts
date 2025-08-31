import express from "express";
import cors from 'cors';
import { loadData } from './dataLoader';
import { buildIndex, searchWord, tableScan } from "./hashIndex";
import { Page, HashIndex } from "./types";

const app = express();
app.use(cors());
app.use(express.json());

let pages: Page[] = [];
let index: HashIndex | null = null;

// Carregar dados e construir índice
app.post("/build-index", (req, res) => {
  const { pageSize, tuplesPerBucket } = req.body;

  pages = loadData("words.txt", pageSize);
  index = buildIndex(pages, tuplesPerBucket);

  res.json({
    numPages: pages.length,
    numBuckets: index.numBuckets,
    collisions: index.collisions,
    overflow: index.overflow,
    firstPage: pages[0],
    lastPage: pages[pages.length - 1]
  });
});

// Buscar por índice
app.get("/search/:word", (req, res) => {
  if (!index) return res.status(400).json({ error: "Index not built" });
  const result = searchWord(index, req.params.word);
  res.json(result);
});

// Table scan
app.get("/table-scan/:word", (req, res) => {
  if (!pages.length) return res.status(400).json({ error: "Pages not loaded" });
  const result = tableScan(pages, req.params.word);
  res.json(result);
});

// Estatísticas
app.get("/stats", (req, res) => {
  if (!index) return res.status(400).json({ error: "Index not built" });
  res.json({
    collisions: index.collisions,
    overflow: index.overflow,
    numBuckets: index.numBuckets,
    pageSize: index.pageSize
  });
});

app.listen(3001, () => {
  console.log("🚀 Backend running at http://localhost:3001");
});
