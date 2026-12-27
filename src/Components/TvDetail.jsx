import { useEffect } from "react";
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
import Backdrop from "../partials/Backdrop";
import Cast from "../partials/Cast";
import PhoneSummary from "../partials/PhoneSummary";
import Reviews from "../partials/Reviews";
import Seasons from "../partials/Seasons";
import SectionTitle from "../partials/SectionTitle";
import { imageUrl } from "../Utils/imageUrl";
import ErrorMessage from "../partials/ErrorMessage";
import WatchlistButton from "../partials/WatchlistButton";
import WhereToWatch from "../partials/WhereToWatch";
import { DetailSkeleton } from "../partials/Skeletons";

const TvDetail = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { info, error } = useSelector((state) => state.tv);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncLoadTV(id));
    return () => {
      dispatch(removeTv());
    };
  }, [dispatch, id]);

  return info ? (
    <div className="relative isolate w-screen min-h-screen h-fit px-[10%] pb-10 overflow-x-hidden">
      <Backdrop path={info.details.backdrop_path} />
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
          className="shadow-[8px_17px_38px_2px_rgba(0,0,0,.5)] h-[30vh] lg:h-[50vh] shrink-0 object-cover"
          src={imageUrl(
            info.details.poster_path || info.details.backdrop_path,
            "w500"
          )}
          alt=""
        />

        <div className="content flex-1 min-w-0 ml-[5%] text-white">
          <h1 className="text-2xl font-bold lg:font-semibold lg:text-5xl text-white">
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
            <h1>
              {info.details.number_of_seasons} Season
              {info.details.number_of_seasons === 1 ? "" : "s"}
            </h1>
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

          <div className="flex flex-wrap gap-3 lg:gap-5">
            <Link
              className="py-2 px-2 lg:py-5 lg:px-5 bg-[#6565CD] rounded-full lg:rounded-lg"
              to={`${pathname}/trailer`}
            >
              <i className="text-xl mr-2 lg:mr-3 ri-play-fill"></i>Play Trailer
            </Link>
            <WatchlistButton
              item={info.details}
              mediaType="tv"
              showLabel
              className="py-2 px-2 lg:py-5 lg:px-5 bg-zinc-800 hover:bg-zinc-700 duration-300 rounded-full lg:rounded-lg"
            />
          </div>
        </div>
      </div>

      <PhoneSummary
        details={info.details}
        date={info.details.first_air_date}
        extra={`${info.details.number_of_seasons} Season${
          info.details.number_of_seasons === 1 ? "" : "s"
        }`}
      />

      {/* part-3 */}
      <WhereToWatch providers={info.watchproviders} />

      {/* part-4 */}
      <Cast cast={info.cast} />
      <Seasons showId={info.details.id} seasons={info.details.seasons} />
      <Reviews reviews={info.reviews} />

      {/* part-5 */}
      <SectionTitle>Recommendations & Similar</SectionTitle>
      <HorizontalCards
        mediaType="tv"
        data={
          info.recommendations.length > 0 ? info.recommendations : info.similar
        }
      />
      <Outlet />
    </div>
  ) : error ? (
    <ErrorMessage
      message={error}
      onRetry={() => {
        dispatch(removeTv());
        dispatch(asyncLoadTV(id));
      }}
    />
  ) : (
    <DetailSkeleton />
  );
};

export default TvDetail;
