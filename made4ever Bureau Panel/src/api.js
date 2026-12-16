import axios from "axios";

const getBaseUrl = () => {
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") {
      return "http://localhost:5000/";
    }
  }
  return "https://made4ever-admin-0kf8.onrender.com/";
};

const instance = axios.create({
  baseURL: getBaseUrl(),
});

export default instance;