// src/api.js
import axios from "axios";

export const BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // agar cookie auth use kar rahe ho; nahi to remove
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
