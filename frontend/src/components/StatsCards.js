import React from "react";

const StatCard = ({ label, value, color, icon }) => (
  <div style={{ ...styles.card, borderTop: `3px solid ${color}` }}>
    <span style={styles.icon}>{icon}</span>
    <div>
      <p style={styles.value}>{value ?? "—"}</p>
      <p style={styles.label}>{label}</p>
    </div>
  </div>
);

const StatsCards = ({ stats }) => {
  const getSeverityCount = (sev) =>
    stats?.bySeverity?.find((s) => s._id === sev)?.count ?? 0;

  return (
    <div style={styles.grid}>
      <StatCard label="Total Threats" value={stats?.total} color="#3b82f6" icon="🛡️" />
      <StatCard label="Critical" value={getSeverityCount("Critical")} color="#ef4444" icon="🔴" />
      <StatCard label="High" value={getSeverityCount("High")} color="#f59e0b" icon="🟠" />
      <StatCard label="Active" value={stats?.byStatus?.find(s => s._id === "Active")?.count ?? 0} color="#22c55e" icon="⚡" />
    </div>
  );
};

const styles = {
  grid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" },
  card: { background: "#111827", borderRadius: "10px", padding: "20px 16px", display: "flex", alignItems: "center", gap: "14px", border: "1px solid #1f2937" },
  icon: { fontSize: "28px" },
  value: { fontSize: "28px", fontWeight: "700", color: "#f9fafb" },
  label: { fontSize: "12px", color: "#6b7280", marginTop: "2px" },
};

export default StatsCards;
