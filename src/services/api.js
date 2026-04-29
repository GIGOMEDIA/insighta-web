import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/v1",
});

export const login = (username) =>
  API.post("/auth/login", { username });

export const getProfiles = (token) =>
  API.get("/profiles", {
    headers: { Authorization: `Bearer ${token}` },
  });

export const exportCSV = (token) =>
  API.get("/profiles/export", {
    headers: { Authorization: `Bearer ${token}` },
    responseType: "blob",
  });