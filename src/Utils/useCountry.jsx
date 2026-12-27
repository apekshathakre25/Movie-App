import { useState } from "react";

const STORAGE_KEY = "movie-app-country";
const DEFAULT_COUNTRY = "IN";

const readSaved = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return /^[A-Z]{2}$/.test(saved) ? saved : DEFAULT_COUNTRY;
  } catch {
    return DEFAULT_COUNTRY; // Storage is blocked by the browser.
  }
};

// The country used for "where to watch", remembered between visits.
const useCountry = () => {
  const [country, setCountry] = useState(readSaved);

  const changeCountry = (code) => {
    setCountry(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch (error) {
      console.error("Could not save the country:", error);
    }
  };

  return [country, changeCountry];
};

export default useCountry;
