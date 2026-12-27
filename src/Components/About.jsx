import { useNavigate } from "react-router-dom";
import redpipes from "../assets/red-pipes.svg";
import deadpool from "../assets/deadpool.png";
import tmdbLogo from "../assets/tmdb.svg";

const FEATURES = [
  "Browse trending, popular and upcoming movies and TV shows, and filter them by genre, year and rating.",
  "See the cast, trailers, reviews and episodes, and find out where to watch in your country.",
  "Save anything you like to a watchlist. It stays in your browser, so you don't need an account.",
];

const About = () => {
  const navigate = useNavigate();
  document.title = "MOVIE-APP | ABOUT";

  return (
    <div
      className="w-screen min-h-screen h-fit px-5 pb-16 bg-[#1F1E24] bg-cover bg-center bg-fixed text-white"
      style={{ backgroundImage: `url("${redpipes}")` }}
    >
      <h1 className="text-2xl font-semibold pt-10 lg:ml-10">
        <button
          type="button"
          aria-label="Back to homepage"
          onClick={() => navigate("/")}
          className="hover:text-[#6565CD] ri-arrow-left-line"
        ></button>
        About
      </h1>

      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <p className="text-5xl lg:text-[90px] lg:leading-tight mt-10 font-bold text-center">
          Hii There,
        </p>
        <img src={deadpool} alt="" className="max-w-full" />
        <h2 className="text-3xl lg:text-5xl mt-10 font-semibold text-center">
          Let&apos;s talk about MOVIE-APP
        </h2>
        <p className="mt-5 text-lg lg:text-xl text-center">
          MOVIE-APP helps you find something good to watch.
        </p>

        <ol className="mt-10 flex flex-col gap-6">
          {FEATURES.map((feature, index) => (
            <li key={feature} className="flex items-start gap-5">
              <span className="text-4xl text-red-700 font-bold">
                {index + 1}
              </span>
              <p className="text-lg lg:text-xl font-semibold">{feature}</p>
            </li>
          ))}
        </ol>

        <section className="credits mt-16 w-full rounded-lg bg-[#0d253f] p-6 flex flex-col items-center gap-4 text-center">
          <h2 className="text-2xl font-semibold">Credits</h2>
          <a href="https://www.themoviedb.org" target="_blank" rel="noreferrer">
            <img src={tmdbLogo} alt="TMDB" className="w-40" />
          </a>
          <p>
            This product uses the TMDB API but is not endorsed or certified by
            TMDB.
          </p>
          <p className="text-zinc-300">
            Where-to-watch information is provided by{" "}
            <a
              href="https://www.justwatch.com"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-white"
            >
              JustWatch
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;
