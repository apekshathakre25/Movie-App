import axios from "axios";

// Requests go through api/tmdb.js, which adds the TMDB token on the server.
const instance = axios.create({
  baseURL: "/api/tmdb/",
  headers: { accept: "application/json" },
});

export default instance;
