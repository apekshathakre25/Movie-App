// Passes the app's requests on to TMDB and adds the secret token, so the token
// never reaches the browser. Vercel runs this file as a serverless function;
// vite.config.js runs the same code for `npm run dev` and `npm run preview`.

const PREFIX = "/api/tmdb/";
// Only the read-only parts of TMDB that the app uses.
const ALLOWED =
  /^(trending|movie|tv|person|search|discover|genre|watch)(\/[\w-]+)+$/;

const send = (res, status, body, cache = "no-store") => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", cache);
  res.end(body);
};

const sendError = (res, status, message) =>
  send(res, status, JSON.stringify({ error: message }));

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return sendError(res, 405, "Only GET requests are allowed.");
  }

  const token = process.env.TMDB_TOKEN;
  if (!token) {
    console.error("TMDB_TOKEN is not set.");
    return sendError(res, 500, "The server is missing its TMDB token.");
  }

  // The rewrite in vercel.json passes the TMDB path as ?path=...
  const url = new URL(req.url, "http://localhost");
  const path = url.pathname.startsWith(PREFIX)
    ? url.pathname.slice(PREFIX.length)
    : url.searchParams.get("path") || "";
  url.searchParams.delete("path");

  if (!ALLOWED.test(path)) {
    return sendError(res, 404, "Unknown TMDB path.");
  }

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/${path}?${url.searchParams}`,
      {
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        signal: AbortSignal.timeout(8000),
      }
    );
    const body = await response.text();
    // Let Vercel reuse good answers for 10 minutes, for speed and fewer calls.
    const cache = response.ok
      ? "public, s-maxage=600, stale-while-revalidate=3600"
      : "no-store";
    return send(res, response.status, body, cache);
  } catch (error) {
    console.error("TMDB request failed:", error);
    return sendError(res, 502, "Could not reach TMDB.");
  }
}
