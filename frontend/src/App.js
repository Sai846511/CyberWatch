import React, { useEffect, useState } from "react";
import { useSocket } from "./hooks/useSocket";
import { fetchStats } from "./utils/api";
import StatsCards from "./components/StatsCards";
import LiveFeed from "./components/LiveFeed";
import ThreatTable from "./components/ThreatTable";
import { SeverityChart, TypeChart, HeatmapChart } from "./components/Charts";

const App = () => {
  const { threats, connected } = useSocket();
  const [stats, setStats] = useState(null);

  const loadStats = async () => {
    const res = await fetchStats();
    setStats(res.data);
  };

  useEffect(() => {
    loadStats();
    const interval = setInterval(loadStats, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>🛡️</span>
          <span style={styles.logoText}>CyberWatch</span>
          <span style={styles.logoSub}>Real-Time Network Threat Dashboard</span>
        </div>
        <div style={styles.headerRight}>
          <span style={{ color: connected ? "#22c55e" : "#ef4444", fontSize: "13px" }}>
            {connected ? "● Connected" : "● Disconnected"}
          </span>
        </div>
      </header>

      <main style={styles.main}>
        {/* Stats */}
        <StatsCards stats={stats} />

        {/* Live Feed + Severity Chart */}
        <div style={styles.row}>
          <div style={{ flex: 2 }}>
            <LiveFeed threats={threats} connected={connected} />
          </div>
          <div style={{ flex: 1 }}>
            <SeverityChart data={stats?.bySeverity} />
          </div>
        </div>

        {/* Type Chart + Heatmap */}
        <div style={styles.row}>
          <div style={{ flex: 1 }}>
            <TypeChart data={stats?.byType} />
          </div>
          <div style={{ flex: 1 }}>
            <HeatmapChart data={stats?.heatmap} />
          </div>
        </div>

        {/* Threat Table */}
        <ThreatTable />
      </main>
    </div>
  );
};

const styles = {
  app: { minHeight: "100vh", background: "#0a0e1a" },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "16px 32px", background: "#0d1117",
    borderBottom: "1px solid #1f2937", position: "sticky", top: 0, zIndex: 100,
  },
  logo: { display: "flex", alignItems: "center", gap: "10px" },
  logoIcon: { fontSize: "24px" },
  logoText: { fontSize: "20px", fontWeight: "700", color: "#60a5fa", letterSpacing: "-0.5px" },
  logoSub: { fontSize: "12px", color: "#4b5563", marginLeft: "4px" },
  headerRight: { display: "flex", alignItems: "center", gap: "16px" },
  main: { padding: "24px 32px", display: "flex", flexDirection: "column", gap: "20px" },
  row: { display: "flex", gap: "20px" },
};

export default App;
