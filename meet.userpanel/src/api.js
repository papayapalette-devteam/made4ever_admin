import axios from "axios";

const LOCAL_URL = "http://localhost:5000/";
const LIVE_URL = "https://made4ever-admin-0kf8.onrender.com/";
// const LIVE_URL = "https://api.made4ever.in/";

export const getUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }

  if (
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1")
  ) {
    return LOCAL_URL;
  }

  return LIVE_URL;
};

const api = axios.create({
  baseURL: getUrl(),
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("meet_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
