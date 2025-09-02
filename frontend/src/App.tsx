import { useState } from "react";
import BuildIndexForm from "./components/BuildIndexForm";
import SearchBox from "./components/SearchBox";
import StatsCard from "./components/StatsCard";
import PagesPreview from "./components/PagesPreview";
import "./App.css"; // nosso css custom

export default function App() {
  const [indexBuilt, setIndexBuilt] = useState(false);
  const [stats, setStats] = useState<any>(null);
  const [pages, setPages] = useState<any>({ firstPage: null, lastPage: null });

  return (
    <div className="container">
      <h1>🔑 Índice Hash Estático</h1>

      {!indexBuilt ? (
        <BuildIndexForm
          onBuilt={(data: any) => {
            setIndexBuilt(true);
            setStats({
              numPages: data.pageSize,
              numBuckets: data.numBuckets,
              collisions: data.collisions,
              overflow: data.overflow,
            });
            setPages({
              firstPage: data.firstPage,
              lastPage: data.lastPage,
            });
          }}
        />
      ) : (
        <>
          <div className="grid">
            <StatsCard stats={stats} />
            <PagesPreview pages={pages} />
          </div>
          <SearchBox />
        </>
      )}
    </div>
  );
}
