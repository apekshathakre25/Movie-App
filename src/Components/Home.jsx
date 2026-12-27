import { useCallback, useEffect, useState } from "react";
import SideNav from "../partials/SideNav";
import TopNav from "../partials/TopNav";
import axios from "../Utils/Axios";
import Header from "../partials/Header";
import HorizontalCards from "../partials/HorizontalCards";
import DropDown from "../partials/DropDown";
import Loading from "./Loading";
import ErrorMessage from "../partials/ErrorMessage";

const Home = () => {
  document.title = "MOVIE-APP | HOMEPAGE";

  const [wallpaper, setWallpaper] = useState(null);
  const [trending, setTrending] = useState(null);
  const [category, setCategory] = useState("all");
  const [error, setError] = useState(null);

  const loadHome = useCallback(async () => {
    setError(null);
    try {
      const { data } = await axios.get(`/trending/${category}/day`);
      setTrending(data.results);
      // Keep the first banner picked, even when the filter changes.
      setWallpaper(
        (current) =>
          current ||
          data.results[Math.floor(Math.random() * data.results.length)]
      );
    } catch (error) {
      console.error("Error fetching trending: ", error);
      setError("Failed to load trending data. Please try again.");
    }
  }, [category]);

  useEffect(() => {
    loadHome();
  }, [loadHome]);

  return wallpaper && trending ? (
    <>
      <SideNav />
      <div className="w-[100%] lg:w-[80%] h-full overflow-auto overflow-x-hidden">
        <TopNav />
        <Header data={wallpaper} />

        <div className="gap-5 flex lg:justify-between p-5">
          <h1 className="text-2xl lg:text-3xl text-zinc-400 font-semibold">
            Trending
          </h1>
          <DropDown
            title="Filter"
            value={category}
            options={["tv", "movie", "all"]}
            func={(e) => setCategory(e)}
          />
        </div>
        {error ? (
          <ErrorMessage message={error} onRetry={loadHome} />
        ) : (
          <HorizontalCards data={trending} />
        )}
      </div>
    </>
  ) : error ? (
    <ErrorMessage message={error} onRetry={loadHome} />
  ) : (
    <Loading />
  );
};

export default Home;
