import { useState } from "react";
import api from "../services/api";

export default function SearchBox() {
  const [word, setWord] = useState("");
  const [result, setResult] = useState<any>(null);
  const [scanResult, setScanResult] = useState<any>(null);

  const searchWord = async () => {
    const res = await api.get(`/search/${word}`);
    setResult(res.data);
  };

  const tableScan = async () => {
    const res = await api.get(`/table-scan/${word}`);
    setScanResult(res.data);
  };

  return (
    <div className="card">
      <h2>🔎 Buscar Palavra</h2>
      <input
        type="text"
        value={word}
        onChange={(e) => setWord(e.target.value)}
        placeholder="Digite a palavra"
      />
      <div className="actions">
        <button onClick={searchWord}>Buscar com Índice</button>
        <button onClick={tableScan}>Table Scan</button>
      </div>

      {result && (
        <div>
          <p><strong>Resultado Índice:</strong></p>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}

      {scanResult && (
        <div>
          <p><strong>Resultado Table Scan:</strong></p>
          <pre>{JSON.stringify(scanResult, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
