import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tmdb from "./api/tmdb.js";

// Runs the Vercel function in api/tmdb.js while working locally.
const localApi = () => {
  const addApi = (server) => {
    server.middlewares.use((req, res, next) =>
      req.url.startsWith("/api/tmdb/") ? tmdb(req, res) : next()
    );
  };
  return {
    name: "local-api",
    configureServer: addApi,
    configurePreviewServer: addApi,
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Without a VITE_ prefix, the token stays on the server side.
  process.env.TMDB_TOKEN ||= loadEnv(mode, process.cwd(), "TMDB_").TMDB_TOKEN || "";

  return { plugins: [react(), localApi()] };
});
