import { useEffect, useState } from "react";
import api from "../services/api";

export default function StatsCard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/stats");
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  if (!stats) return null;

  return (
    <div className="card">
      <h2>📊 Estatísticas</h2>
      <ul>
        <li>📄 Páginas: {stats.numPages}</li>
        <li>🪣 Buckets: {stats.numBuckets}</li>
        <li>💥 Colisões: {stats.collisions}</li>
        <li>⬆️ Overflow: {stats.overflow}</li>
      </ul>
    </div>
  );
}
