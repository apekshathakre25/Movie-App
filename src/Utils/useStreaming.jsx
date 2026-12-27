import { useEffect, useState } from "react";
import axios from "./Axios";

const STORAGE_KEY = "movie-app-services";

const readSaved = () => {
  try {
    const ids = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(ids) ? ids.filter(Number.isInteger) : [];
  } catch {
    return [];
  }
};

// The streaming services someone has, remembered between visits.
export const useMyServices = () => {
  const [services, setServices] = useState(readSaved);

  const save = (ids) => {
    setServices(ids);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (error) {
      console.error("Could not save the services:", error);
    }
  };

  return [services, save];
};

// Movie services in a country, most popular first. null while loading.
export const useServiceList = (country) => {
  const [result, setResult] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    const rank = (service) => service.display_priorities?.[country] ?? 9999;
    axios
      .get("/watch/providers/movie", {
        params: { watch_region: country },
        signal: controller.signal,
      })
      .then(({ data }) => {
        const list = data.results.sort((a, b) => rank(a) - rank(b));
        setResult({ country, list });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error("Error loading services:", error);
        setResult({ country, list: [] });
      });
    return () => controller.abort();
  }, [country]);

  return result.country === country ? result.list : null;
};

// Countries TMDB has streaming information for.
export const useStreamingCountries = () => {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    axios
      .get("/watch/providers/regions", { signal: controller.signal })
      .then(({ data }) => setCountries(data.results))
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error("Error loading countries:", error);
        }
      });
    return () => controller.abort();
  }, []);

  return countries;
};
