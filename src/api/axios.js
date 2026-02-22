import axios from "axios";

const api = axios.create({
  baseURL: "https://testbe.superbstore.in",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;