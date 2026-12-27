import { Link } from "react-router-dom";
import { imageUrl } from "../Utils/imageUrl";
import WatchlistButton from "./WatchlistButton";

const Card = ({ data, title }) => {
  return (
    <div className="flex flex-wrap w-full h-full px-[5%] bg-[#1F1E24] justify-center">
      {data.map((item) => {
        const mediaType = item.media_type || title;
        return (
          <div
            className="relative w-[25vh] mr-[5%] mb-[5%]"
            key={`${mediaType}-${item.id}`}
          >
            <Link to={`/${mediaType}/details/${item.id}`}>
              <img
                className="shadow-[8px_17px_38px_2px_rgba(0,0,0,.5)] w-full h-[40vh] object-cover"
                src={
                  item.poster_path || !item.backdrop_path
                    ? imageUrl(item.poster_path || item.profile_path, "w342")
                    : imageUrl(item.backdrop_path, "w780")
                }
                loading="lazy"
                alt=""
              />
              <h1 className="text-xl text-zinc-300 mt-3 font-semibold">
                {item.name ||
                  item.title ||
                  item.original_name ||
                  item.original_title}
              </h1>
              {item.vote_average > 0 && (
                <div className="absolute right-[-8%] top-[31vh] text-white w-[6vh] text-xl font-semibold h-[6vh] rounded-full flex justify-center items-center bg-yellow-600">
                  {(item.vote_average * 10).toFixed()} <p>%</p>
                </div>
              )}
            </Link>
            {(mediaType === "movie" || mediaType === "tv") && (
              <WatchlistButton
                item={item}
                mediaType={mediaType}
                className="absolute top-2 right-2 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-[#6556CD] duration-300"
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Card;
