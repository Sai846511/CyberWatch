import axios from "axios";

const API = axios.create({ baseURL: "/api" });

export const fetchThreats = (params) => API.get("/threats", { params });
export const fetchStats = () => API.get("/stats");
export const updateStatus = (id, status) => API.patch(`/threats/${id}/status`, { status });
export const deleteThreat = (id) => API.delete(`/threats/${id}`);
