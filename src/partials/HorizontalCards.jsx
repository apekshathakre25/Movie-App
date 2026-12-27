import { Link } from "react-router-dom";
import { imageUrl } from "../Utils/imageUrl";
import WatchlistButton from "./WatchlistButton";

const HorizontalCards = ({ data, mediaType }) => {
  return (
    <div className="w-[100%] flex overflow-y-hidden mb-4 p-4">
      {data.length > 0 ? (
        data.map((item, index) => {
          const type = item.media_type || mediaType;
          return (
            <div
              key={index}
              className="relative min-w-[40%] lg:min-w-[15%] h-[35vh] bg-zinc-900 mr-5 mb-5"
            >
              <Link to={`/${type}/details/${item.id}`} className="block h-full">
                <img
                  className="object-cover w-full h-[45%]"
                  src={
                    item.backdrop_path
                      ? imageUrl(item.backdrop_path, "w300")
                      : imageUrl(item.poster_path || item.profile_path, "w342")
                  }
                  loading="lazy"
                  alt=""
                />

                <div className="text-white p-3 h-[45%] overflow-y-auto">
                  <h1 className="text-sm font-bold lg:text-lg lg:font-semibold">
                    {item.title ||
                      item.name ||
                      item.original_name ||
                      item.original_title}
                  </h1>
                  <p className="text-[10px] lg:text-base">
                    {item?.overview?.slice(0, 50)}...
                    <span className="text-zinc-600 text-xs">More</span>
                  </p>
                </div>
              </Link>
              {(type === "movie" || type === "tv") && (
                <WatchlistButton
                  item={item}
                  mediaType={type}
                  className="absolute top-2 right-2 w-9 h-9 rounded-full bg-black/70 text-white hover:bg-[#6556CD] duration-300"
                />
              )}
            </div>
          );
        })
      ) : (
        <h1 className="text-3xl text-white font-black text-center mt-5">
          Nothing to Show
        </h1>
      )}
    </div>
  );
};
export default HorizontalCards;
