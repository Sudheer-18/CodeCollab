const configuredApiBaseUrl = import.meta.env.VITE_API_URL?.trim();
export const API_BASE_URL = (configuredApiBaseUrl || "http://localhost:5000").replace(/\/+$/, "");
export const WS_BASE_URL = import.meta.env.VITE_WS_URL || API_BASE_URL.replace(/^http/, "ws");