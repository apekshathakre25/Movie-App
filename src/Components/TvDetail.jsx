import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncLoadTV, removeTv } from "../store/actions/TvAction";
import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import HorizontalCards from "../partials/HorizontalCards";

const TvDetail = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { info } = useSelector((state) => state.tv);

  const dispatch = useDispatch();
  console.log("info", info);

  useEffect(() => {
    dispatch(asyncLoadTV(id));
    return () => {
      dispatch(removeTv());
    };
  }, [id]);

  return info ? (
    <div
      style={{
        background: `linear-gradient(rgba(0,0,0,.2), rgba(0,0,0,.5), rgba(0,0,0,.7)), url(https://image.tmdb.org/t/p/original/${info.details.backdrop_path})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
      className="relative w-screen h-[200vh] px-[10%]"
    >
      {/* part-1 */}
      <nav className="h-[10vh] w-full text-zinc-100 flex items-center gap-10 text-2xl">
        <Link
          onClick={() => navigate(-1)}
          className="hover:text-[#6565CD] ri-arrow-left-line"
        ></Link>
        <a target="_blank" href={info.details.homepage}>
          <i className="ri-external-link-fill"></i>
        </a>
        <a
          target="_blank"
          href={`https://www.wikidata.org/wiki/${info.externalid.wikidata_id}`}
        >
          <i className="ri-earth-fill"></i>
        </a>
        <a
          target="_blank"
          href={`https://www.imdb.com/title/${info.externalid.imdb_id}`}
        >
          IMDB
        </a>
      </nav>

      {/* part-2 */}
      <div className="w-full flex">
        <img
          className="shadow-[8px_17px_38px_2px_rgba(0,0,0,.5)] h-[30vh] lg:h-[50vh] object-cover"
          src={`https://image.tmdb.org/t/p/original/${
            info.details.poster_path || info.details.backdrop_path
          }`}
          alt=""
        />

        <div className="conent ml-[5%] text-white">
          <h1 className="text-2xl font-bold lg:font-semibold lg:w-screen lg:text-5xl font-black">
            {info.details.name ||
              info.details.title ||
              info.details.original_name ||
              info.details.original_title}

            <span className="text-xl lg:text-2xl font-bold text-zinc-200">
              ({info.details.first_air_date.split("-")[0]})
            </span>
          </h1>

          <div className="hidden mt-5 mb-5 lg:flex items-center gap-x-3">
            <span className="text-white w-[5vh] text-xl font-semibold h-[5vh] rounded-full flex justify-center items-center bg-yellow-600">
              {(info.details.vote_average * 10).toFixed()} <p>%</p>
            </span>
            <h1 className="font-semibold text-2xl w-[60px] leading-6">
              User Score
            </h1>
            <h1>{info.details.first_air_date}</h1>
            <h1>{info.details.genres.map((genre) => genre.name).join(",")}</h1>
            <h1>{info.details.runtime}Min</h1>
          </div>

          <h1 className="text-sm lg:text-2xl mb-5 lg:mb-0 font-semibold italic text-zinc-200">
            {info.details.tagline}
          </h1>

          <h1 className="hidden lg:block text-2xl mt-5 mb-3">Overview</h1>
          <p className="hidden lg:block">{info.details.overview}</p>

          <h1 className="hidden lg:block text-2xl mt-5 mb-3">
            Movie Translations
          </h1>
          <p className="mb-10 hidden lg:block">
            {info.translations.join(", ")}
          </p>

          <Link
            className="py-2 px-2 lg:py-5 lg:px-5 bg-[#6565CD] rounded-full lg:rounded-lg"
            to={`${pathname}/trailer`}
          >
            <i className="text-xl mr-2 lg:mr-3 ri-play-fill"></i>Play Trailer
          </Link>
        </div>
      </div>

      {/* part-3 */}
      <div className="w-[80%] flex flex-col gap-y-5 mt-20">
        {info.watchprovider && info.watchprovider.flatrate && (
          <div className="flex gap-x-5 lg:gap-x-10 items-center text-white">
            <h1>Available for Platforms</h1>
            {info.watchprovider.flatrate.map((item, index) => (
              <img
                title={item.provider_name}
                className="w-[5vh] h-[5vh] object-cover rounded-md"
                key={index}
                src={`https://image.tmdb.org/t/p/original/${item.logo_path}`}
                alt={`${item.provider_name} logo`}
              />
            ))}
          </div>
        )}

        {info.watchprovider && info.watchprovider.rent && (
          <div className="flex gap-x-5 lg:gap-x-10 items-center text-white">
            <h1>Available for Rent</h1>
            {info.watchprovider.rent.map((w, index) => (
              <img
                title={w.provider_name}
                className="w-[5vh] h-[5vh] object-cover rounded-md"
                key={index}
                src={`https://image.tmdb.org/t/p/original/${w.logo_path}`}
                alt={`${w.provider_name} logo`}
              />
            ))}
          </div>
        )}

        {info.watchprovider && info.watchprovider.buy && (
          <div className="flex gap-x-5 lg:gap-x-10 items-center text-white">
            <h1>Available for Purchase</h1>
            {info.watchprovider.buy.map((w, index) => (
              <img
                title={w.provider_name}
                className="w-[5vh] h-[5vh] object-cover rounded-md"
                key={index}
                src={`https://image.tmdb.org/t/p/original/${w.logo_path}`}
                alt={`${w.provider_name} logo`}
              />
            ))}
          </div>
        )}
      </div>

      {/* part-4 */}
      <hr className="mt-10 mb-5 border-none h-[2px] bg-zinc-500" />
      <h1 className="text-2xl lg:text-3xl font-bold text-white text-center">
        Seasons
      </h1>
      <div className="w-[100%] flex overflow-y-hidden mb-5 p-5">
        {info.details.seasons.length > 0 ? (
          info.details.seasons.map((season, i) => (
            <div className="w-[15vh] mr-[2%]">
              <img
                key={i}
                className="shadow-[8px_17px_38px_2px_rgba(0,0,0,.5)] w-[35vw] object-cover"
                src={`https://image.tmdb.org/t/p/original/${
                  season.poster_path ||
                  season.backdrop_path ||
                  season.profile_path
                } `}
                alt=""
              />
              <h1 className="text-2xl text-zinc-300 mt-3 font-semibold text-center">
                {season.name}
              </h1>
            </div>
          ))
        ) : (
          <h1>Nothing to Show</h1>
        )}
      </div>

      {/* part-5 */}
      <hr className="mt-10 mb-5 border-none h-[2px] bg-zinc-500" />
      <h1 className="text-xl text-center lg:text-3xl font-bold text-white">
        Recommendations & Similar{" "}
      </h1>
      <HorizontalCards
        data={
          info.recommendations.length > 0 ? info.recommendations : info.similar
        }
      />
      <Outlet />
    </div>
  ) : (
    <h1>Loading...</h1>
  );
};

export default TvDetail;
