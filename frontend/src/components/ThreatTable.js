import React, { useState, useEffect } from "react";
import { fetchThreats, updateStatus, deleteThreat } from "../utils/api";
import SeverityBadge from "./SeverityBadge";

const statusColors = {
  Active: "#ef4444",
  Blocked: "#22c55e",
  Investigating: "#f59e0b",
  Resolved: "#6b7280",
};

const ThreatTable = () => {
  const [threats, setThreats] = useState([]);
  const [filter, setFilter] = useState({ severity: "", type: "", status: "" });

  const load = async () => {
    const res = await fetchThreats({ ...filter, limit: 30 });
    setThreats(res.data.threats);
  };

  useEffect(() => { load(); }, [filter]);

  const handleStatus = async (id, status) => {
    await updateStatus(id, status);
    load();
  };

  const handleDelete = async (id) => {
    await deleteThreat(id);
    setThreats((prev) => prev.filter((t) => t._id !== id));
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>🗂 Threat Log</h2>
        <div style={styles.filters}>
          {["severity", "type", "status"].map((key) => (
            <select key={key} value={filter[key]} onChange={(e) => setFilter({ ...filter, [key]: e.target.value })} style={styles.select}>
              <option value="">{key.charAt(0).toUpperCase() + key.slice(1)}: All</option>
              {key === "severity" && ["Low","Medium","High","Critical"].map(v => <option key={v}>{v}</option>)}
              {key === "type" && ["DDoS","SQL Injection","XSS","Brute Force","Port Scan","Malware","Phishing","MITM"].map(v => <option key={v}>{v}</option>)}
              {key === "status" && ["Active","Blocked","Investigating","Resolved"].map(v => <option key={v}>{v}</option>)}
            </select>
          ))}
        </div>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.thead}>
              {["Type","Severity","Source IP","Target IP","Protocol","Status","Time","Actions"].map(h => (
                <th key={h} style={styles.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {threats.map((t) => (
              <tr key={t._id} style={styles.tr}>
                <td style={styles.td}><span style={styles.type}>{t.type}</span></td>
                <td style={styles.td}><SeverityBadge severity={t.severity} /></td>
                <td style={{ ...styles.td, fontFamily: "monospace", fontSize: "12px" }}>{t.sourceIP}</td>
                <td style={{ ...styles.td, fontFamily: "monospace", fontSize: "12px" }}>{t.targetIP}</td>
                <td style={styles.td}>{t.protocol}</td>
                <td style={styles.td}>
                  <select
                    value={t.status}
                    onChange={(e) => handleStatus(t._id, e.target.value)}
                    style={{ ...styles.select, color: statusColors[t.status] }}
                  >
                    {["Active","Blocked","Investigating","Resolved"].map(s => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td style={{ ...styles.td, fontSize: "11px", color: "#6b7280" }}>
                  {new Date(t.timestamp).toLocaleString()}
                </td>
                <td style={styles.td}>
                  <button onClick={() => handleDelete(t._id)} style={styles.del}>🗑</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  container: { background: "#111827", borderRadius: "10px", border: "1px solid #1f2937", overflow: "hidden" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderBottom: "1px solid #1f2937", flexWrap: "wrap", gap: "10px" },
  title: { fontSize: "14px", fontWeight: "600", color: "#e5e7eb" },
  filters: { display: "flex", gap: "8px" },
  select: { background: "#1f2937", color: "#9ca3af", border: "1px solid #374151", borderRadius: "6px", padding: "5px 8px", fontSize: "12px", cursor: "pointer" },
  table: { width: "100%", borderCollapse: "collapse" },
  thead: { background: "#0d1117" },
  th: { padding: "10px 14px", textAlign: "left", fontSize: "11px", color: "#6b7280", fontWeight: "600", letterSpacing: "0.5px", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #1f2937", transition: "background 0.2s" },
  td: { padding: "10px 14px", fontSize: "13px", color: "#d1d5db" },
  type: { color: "#60a5fa", fontWeight: "500" },
  del: { background: "none", border: "none", cursor: "pointer", fontSize: "14px", opacity: 0.7 },
};

export default ThreatTable;
