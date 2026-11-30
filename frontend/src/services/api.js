import axios from "axios";

const TOKEN_KEY = "ai_resume_token";
const USER_KEY = "ai_resume_user";

let apiBaseUrl = import.meta.env.VITE_API_URL;

if (!apiBaseUrl || apiBaseUrl === "/api") {
  const isLocal =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1" ||
      window.location.hostname === "[::1]");

  apiBaseUrl = isLocal ? "/api" : "https://ai-resume-analyzer-gol8.onrender.com/api";
}

if (apiBaseUrl !== "/api" && !apiBaseUrl.endsWith("/api") && !apiBaseUrl.endsWith("/api/")) {
  apiBaseUrl = apiBaseUrl.replace(/\/+$/, "") + "/api";
}

const api = axios.create({
  baseURL: apiBaseUrl,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const geminiApiKey = localStorage.getItem("custom_gemini_api_key");
  if (geminiApiKey) {
    config.headers["x-gemini-api-key"] = geminiApiKey;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      window.dispatchEvent(new Event("auth:expired"));
    }

    const status = error.response?.status;
    let message;

    if (!error.response) {
      // Network failure, CORS block, or server asleep — never show raw axios text.
      message = "We couldn't reach the server. Check your connection and try again.";
    } else if (status === 503) {
      message = "The service is temporarily unavailable. Please try again in a minute.";
    } else if (status >= 500 && !error.response?.data?.message) {
      message = "Something went wrong on our side. Please try again.";
    } else {
      message = error.response?.data?.message || "Request failed. Please try again.";
    }

    if (status >= 500) {
      console.error("API error", status, error.response?.data);
    }

    const apiError = new Error(message);
    apiError.details = error.response?.data?.details || [];

    return Promise.reject(apiError);
  }
);

export default api;
