import React from "react";
import { Doughnut, Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Filler,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Filler);

const chartDefaults = {
  plugins: { legend: { labels: { color: "#9ca3af", font: { size: 11 } } } },
};

export const SeverityChart = ({ data }) => {
  const counts = ["Critical", "High", "Medium", "Low"].map(
    (s) => data?.find((d) => d._id === s)?.count ?? 0
  );
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Severity Breakdown</h3>
      <Doughnut
        data={{
          labels: ["Critical", "High", "Medium", "Low"],
          datasets: [{ data: counts, backgroundColor: ["#ef4444", "#f59e0b", "#3b82f6", "#22c55e"], borderWidth: 0 }],
        }}
        options={{ ...chartDefaults, cutout: "65%" }}
      />
    </div>
  );
};

export const TypeChart = ({ data }) => {
  const labels = data?.map((d) => d._id) ?? [];
  const counts = data?.map((d) => d.count) ?? [];
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Threats by Type</h3>
      <Bar
        data={{
          labels,
          datasets: [{ label: "Count", data: counts, backgroundColor: "#3b82f6", borderRadius: 4 }],
        }}
        options={{
          ...chartDefaults,
          scales: {
            x: { ticks: { color: "#6b7280", font: { size: 10 } }, grid: { color: "#1f2937" } },
            y: { ticks: { color: "#6b7280" }, grid: { color: "#1f2937" } },
          },
          plugins: { legend: { display: false } },
        }}
      />
    </div>
  );
};

export const HeatmapChart = ({ data }) => {
  const hours = Array.from({ length: 24 }, (_, i) => `${i}:00`);
  const counts = hours.map((_, i) => data?.find((d) => d._id === i)?.count ?? 0);
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Attack Frequency (Last 24h)</h3>
      <Line
        data={{
          labels: hours,
          datasets: [{
            label: "Threats",
            data: counts,
            borderColor: "#6366f1",
            backgroundColor: "rgba(99,102,241,0.15)",
            fill: true,
            tension: 0.4,
            pointRadius: 3,
            pointBackgroundColor: "#6366f1",
          }],
        }}
        options={{
          ...chartDefaults,
          scales: {
            x: { ticks: { color: "#6b7280", font: { size: 9 }, maxTicksLimit: 12 }, grid: { color: "#1f2937" } },
            y: { ticks: { color: "#6b7280" }, grid: { color: "#1f2937" } },
          },
        }}
      />
    </div>
  );
};

const styles = {
  card: { background: "#111827", borderRadius: "10px", padding: "16px", border: "1px solid #1f2937" },
  title: { fontSize: "13px", fontWeight: "600", color: "#9ca3af", marginBottom: "14px" },
};
