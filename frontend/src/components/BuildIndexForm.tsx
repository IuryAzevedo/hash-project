import { useState } from "react";
import api from "../services/api";

interface Props {
  onBuilt: (data: any) => void;
}

export default function BuildIndexForm({ onBuilt }: Props) {
  const [pageSize, setPageSize] = useState(50);
  const [tuplesPerBucket, setTuplesPerBucket] = useState(20);

  const buildIndex = async () => {
    const res = await api.post("/build-index", {
      pageSize,
      tuplesPerBucket,
    });
    onBuilt(res.data);
  };

  return (
    <div className="card">
      <h2>Construir Índice</h2>
      <input
        type="number"
        value={pageSize}
        onChange={(e) => setPageSize(Number(e.target.value))}
        placeholder="Tamanho da página"
      />
      <input
        type="number"
        value={tuplesPerBucket}
        onChange={(e) => setTuplesPerBucket(Number(e.target.value))}
        placeholder="Tuplas por bucket"
      />
      <button onClick={buildIndex}>Construir Índice</button>
    </div>
  );
}
