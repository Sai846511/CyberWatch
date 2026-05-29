import React from "react";
import SeverityBadge from "./SeverityBadge";

const LiveFeed = ({ threats, connected }) => {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>⚡ Live Threat Feed</h2>
        <span style={{ ...styles.dot, background: connected ? "#22c55e" : "#ef4444" }}>
          {connected ? "● LIVE" : "● OFFLINE"}
        </span>
      </div>
      <div style={styles.feed}>
        {threats.length === 0 && (
          <p style={{ color: "#6b7280", textAlign: "center", padding: "20px" }}>
            Waiting for threats...
          </p>
        )}
        {threats.map((t, i) => (
          <div key={t._id || i} style={styles.item}>
            <div style={styles.row}>
              <span style={styles.type}>{t.type}</span>
              <SeverityBadge severity={t.severity} />
              <span style={styles.time}>
                {new Date(t.timestamp).toLocaleTimeString()}
              </span>
            </div>
            <div style={styles.ips}>
              <span style={styles.ip}>🔴 {t.sourceIP}</span>
              <span style={{ color: "#4b5563" }}> → </span>
              <span style={styles.ip}>🟢 {t.targetIP}</span>
              <span style={styles.proto}>{t.protocol}:{t.port}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { background: "#111827", borderRadius: "10px", border: "1px solid #1f2937", overflow: "hidden" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderBottom: "1px solid #1f2937" },
  title: { fontSize: "14px", fontWeight: "600", color: "#e5e7eb" },
  dot: { fontSize: "11px", fontWeight: "bold", padding: "3px 8px", borderRadius: "12px", color: "#fff" },
  feed: { maxHeight: "420px", overflowY: "auto" },
  item: { padding: "10px 16px", borderBottom: "1px solid #1f2937", animation: "fadeIn 0.3s ease" },
  row: { display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" },
  type: { fontWeight: "600", fontSize: "13px", color: "#60a5fa", flex: 1 },
  time: { fontSize: "11px", color: "#6b7280" },
  ips: { display: "flex", alignItems: "center", gap: "6px", fontSize: "12px" },
  ip: { color: "#9ca3af", fontFamily: "monospace" },
  proto: { marginLeft: "auto", color: "#4b5563", fontSize: "11px", fontFamily: "monospace" },
};

export default LiveFeed;
