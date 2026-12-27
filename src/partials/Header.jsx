import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { imageUrl } from "../Utils/imageUrl";

const SLIDE_MS = 7000;

const wantsLessMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Homepage banner that moves through a few titles.
const Header = ({ items }) => {
  // The previous picture stays underneath while the new one fades in.
  const [{ index, previous }, setSlide] = useState({ index: 0, previous: 0 });
  const show = (i) =>
    setSlide((slide) => ({ index: i, previous: slide.index }));
  const [playing, setPlaying] = useState(() => !wantsLessMotion());
  const [hovered, setHovered] = useState(false);
  const data = items[index];
  const next = (index + 1) % items.length;
  const moving = playing && !hovered && items.length > 1;

  // Runs again after every slide, so picking one gives it its full time.
  useEffect(() => {
    if (!moving) return;
    const timer = setTimeout(() => show(next), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [moving, next]);

  return (
    <div
      className="banner relative isolate w-full h-[50vh] flex flex-col justify-end items-start p-[5%] overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {/* Loads one picture ahead, not all of them at once */}
      {items.map((item, i) =>
        [index, previous, next].includes(i) ? (
          <div
            key={item.id}
            className={`absolute inset-0 -z-10 bg-cover bg-[center_10%] transition-opacity duration-1000 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,.2), rgba(0,0,0,.5), rgba(0,0,0,.7)), url(${imageUrl(
                item.backdrop_path,
                "w1280"
              )})`,
            }}
          ></div>
        ) : null
      )}

      <h1 className="text-2xl lg:text-5xl font-black text-white">
        {data.name || data.title || data.original_name || data.original_title}
      </h1>
      <p className="w-full lg:w-[80%] mt-3 text-white mb-3">
        {data.overview?.slice(0, 200)}
        {data.overview?.length > 200 && "..."}{" "}
        <Link
          to={`/${data.media_type}/details/${data.id}`}
          className="text-blue-400"
        >
          More
        </Link>
      </p>
      <p className="text-white flex gap-3">
        <i className="text-yellow-500 ri-megaphone-fill"></i>{" "}
        {data.release_date || data.first_air_date || "No Information"}
        <i className="text-yellow-500 ri-album-fill"></i>{" "}
        {data.media_type.toUpperCase()}
      </p>
      <Link
        to={`/${data.media_type}/details/${data.id}/trailer`}
        className="p-2 rounded-lg bg-[#6556CD] lg:p-4 lg:rounded text-white font-semibold mt-5"
      >
        Watch Trailer
      </Link>

      {items.length > 1 && (
        <div className="absolute right-[5%] bottom-4 flex items-center gap-1">
          <button
            type="button"
            aria-label={playing ? "Pause banner" : "Play banner"}
            onClick={() => setPlaying(!playing)}
            className={`mr-1 text-xl text-white ${
              playing ? "ri-pause-fill" : "ri-play-fill"
            }`}
          ></button>
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Show ${item.name || item.title}`}
              aria-current={i === index}
              onClick={() => show(i)}
              className="py-3 px-1"
            >
              <span
                className={`block h-2 rounded-full duration-300 ${
                  i === index ? "w-6 bg-white" : "w-2 bg-white/50"
                }`}
              ></span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Header;
