import axios from "axios";

let authToken: string | null = null;

export const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ??
    (process.env.NODE_ENV === "production"
      ? "https://quiz-mteg.onrender.com"
      : "http://localhost:4000"),
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  if (authToken) config.headers.Authorization = `Bearer ${authToken}`;
  return config;
});

export const setAuthToken = (token: string | null) => {
  authToken = token;
  if (typeof window !== "undefined") {
    if (token) window.localStorage.setItem("quizmaster_token", token);
    else window.localStorage.removeItem("quizmaster_token");
  }
};

export const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (typeof message === "string" && message.trim()) return message;
    if (!error.response) return "Cannot reach the QuizMaster API. Check the backend service and API URL.";
    return "The request failed. Please try again.";
  }
  return "Something went wrong.";
};
