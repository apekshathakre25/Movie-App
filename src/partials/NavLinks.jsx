import { Link } from "react-router-dom";

// Shared by the desktop sidebar and the mobile menu.
const NavLinks = () => {
  return (
    <>
      <h1 className="text-2xl text-white font-bold">
        <i className="ri-tv-fill text-[#6556CD] mr-2"></i>
        <span className="text-xl lg:text-2xl">MOVIE-APP</span>
      </h1>
      <nav className="flex flex-col text-zinc-400 text-xl">
        <h1 className="text-white font-semibold text-xl mt-8 mb-5">
          New Feeds
        </h1>
        <Link
          to="/tonight"
          className="hover:bg-[#6556CD] p-4 hover:text-white rounded-lg duration-300"
        >
          <i className="mr-2 ri-moon-fill"></i>Tonight
        </Link>
        <Link
          to="/trending"
          className="hover:bg-[#6556CD] p-4 hover:text-white rounded-lg duration-300"
        >
          <i className="mr-1 ri-fire-fill"></i>Trending
        </Link>
        <Link
          to="/popular"
          className="hover:bg-[#6556CD] p-4 hover:text-white rounded-lg duration-300"
        >
          <i className="mr-2 ri-bard-fill"></i>Popular
        </Link>
        <Link
          to="/movie"
          className="hover:bg-[#6556CD] p-4 hover:text-white rounded-lg duration-300"
        >
          <i className="mr-2 ri-movie-2-fill"></i> Movies
        </Link>
        <Link
          to="/tvshows"
          className="hover:bg-[#6556CD] p-4 hover:text-white rounded-lg duration-300"
        >
          <i className="mr-2 ri-tv-2-fill"></i>Tv Shows
        </Link>
        <Link
          to="/people"
          className="hover:bg-[#6556CD] p-4 hover:text-white rounded-lg duration-300"
        >
          <i className="mr-2 ri-team-fill"></i>Peoples
        </Link>
        <Link
          to="/watchlist"
          className="hover:bg-[#6556CD] p-4 hover:text-white rounded-lg duration-300"
        >
          <i className="mr-2 ri-bookmark-fill"></i>Watchlist
        </Link>
      </nav>

      <hr className="border-none h-[1px] bg-zinc-400" />

      <nav className="flex flex-col text-zinc-400 text-xl">
        <h1 className="text-white font-semibold text-xl mt-5 mb-5">
          Website Information
        </h1>
        <Link
          to="/about"
          className="hover:bg-[#6556CD] p-4 hover:text-white rounded-lg duration-300"
        >
          <i className="mr-2 ri-information-2-fill"></i>About
        </Link>
        <Link
          to="/contact"
          className="hover:bg-[#6556CD] p-4 hover:text-white rounded-lg duration-300"
        >
          <i className="mr-2 ri-phone-fill"></i> Contact
        </Link>
      </nav>
      <Link
        to="/about"
        className="block mt-5 px-4 text-sm text-zinc-500 hover:text-white"
      >
        Movie data from TMDB
      </Link>
    </>
  );
};

export default NavLinks;
