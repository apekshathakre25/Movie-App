import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SideNav from "../partials/SideNav";
import TopNav from "../partials/TopNav";
import axios from "../Utils/Axios";
import Header from "../partials/Header";
import HorizontalCards from "../partials/HorizontalCards";
import DropDown from "../partials/DropDown";
import ErrorMessage from "../partials/ErrorMessage";
import GenreRow from "../partials/GenreRow";
import { BannerSkeleton, RowSkeleton } from "../partials/Skeletons";

const BANNER_SIZE = 5;

const GENRE_ROWS = [
  { genre: "28", title: "Action movies" },
  { genre: "35", title: "Comedy movies" },
  { genre: "18", title: "Drama movies" },
  { genre: "878", title: "Science fiction movies" },
  { genre: "27", title: "Horror movies" },
  { genre: "16", title: "Animated movies" },
];

const Home = () => {
  document.title = "MOVIE-APP | HOMEPAGE";

  const [banner, setBanner] = useState(null);
  const [trending, setTrending] = useState(null);
  const [category, setCategory] = useState("all");
  const [error, setError] = useState(null);

  const loadHome = useCallback(async () => {
    setError(null);
    try {
      const { data } = await axios.get(`/trending/${category}/day`);
      setTrending(data.results);
      // Keep the first banner, even when the filter changes.
      setBanner(
        (current) =>
          current ||
          data.results
            .filter((item) => item.backdrop_path && item.media_type !== "person")
            .slice(0, BANNER_SIZE)
      );
    } catch (error) {
      console.error("Error fetching trending: ", error);
      setError("Failed to load trending data. Please try again.");
    }
  }, [category]);

  useEffect(() => {
    loadHome();
  }, [loadHome]);

  return (
    <>
      <SideNav />
      <div className="w-[100%] lg:w-[80%] h-full overflow-auto overflow-x-hidden">
        <TopNav />
        {banner?.length > 0 && <Header items={banner} />}
        {!banner && !error && <BannerSkeleton />}

        <Link
          to="/tonight"
          className="m-5 mb-0 p-5 flex items-center justify-between gap-5 rounded-lg bg-[#6556CD] hover:bg-[#7a6be0] duration-300 text-white"
        >
          <span>
            <span className="block text-xl font-semibold">
              What should I watch tonight?
            </span>
            Pick a mood and get three movies you can stream now.
          </span>
          <i className="text-3xl ri-arrow-right-line"></i>
        </Link>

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
        ) : trending ? (
          <HorizontalCards data={trending} />
        ) : (
          <RowSkeleton />
        )}

        {GENRE_ROWS.map((row) => (
          <GenreRow key={row.genre} {...row} />
        ))}
      </div>
    </>
  );
};

export default Home;
