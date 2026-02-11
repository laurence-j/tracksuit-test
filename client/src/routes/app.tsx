import { useEffect, useState } from "react";
import { Header } from "../components/header/header.tsx";
import { Insights } from "../components/insights/insights.tsx";
import styles from "./app.module.css";
import type { Insight } from "../schemas/insight.ts";

export const App = () => {
  const [insights, setInsights] = useState<Insight[]>([]);

  useEffect(() => {
    fetch(`/api/insights`)
      .then((res) => res.json())
      .then((data) => setInsights(data));
  }, []);

  const handleAddInsight = (insight: Insight) => {
    setInsights((prev) => [...prev, insight]);
  };

  const handleDeleteInsight = (id: number) => {
    setInsights((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <main className={styles.main}>
      <Header onAddInsight={handleAddInsight} />
      <Insights
        className={styles.insights}
        insights={insights}
        onDeleteInsight={handleDeleteInsight}
      />
    </main>
  );
};
