import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncLoadPeople, removePeople } from "../store/actions/PeopleAction";
import { Link, useNavigate, useParams } from "react-router-dom";
import HorizontalCards from "../partials/HorizontalCards";
import { imageUrl } from "../Utils/imageUrl";
import ErrorMessage from "../partials/ErrorMessage";
import { DetailSkeleton } from "../partials/Skeletons";
import DropDown from "../partials/DropDown";
import LongText from "../partials/LongText";

// TMDB's gender codes. 0 means not set, so nothing is shown for it.
const GENDERS = { 1: "Female", 2: "Male", 3: "Non-binary" };

const getLinks = (ids) =>
  [
    ["Wikidata", "ri-earth-fill", "https://www.wikidata.org/wiki/", ids.wikidata_id],
    ["Instagram", "ri-instagram-fill", "https://www.instagram.com/", ids.instagram_id],
    ["Facebook", "ri-facebook-circle-fill", "https://www.facebook.com/", ids.facebook_id],
    ["X", "ri-twitter-x-fill", "https://www.twitter.com/", ids.twitter_id],
  ].filter(([, , , id]) => id);

const getFacts = (details) =>
  [
    ["Known For", details.known_for_department],
    ["Gender", GENDERS[details.gender]],
    ["Birth Date", details.birthday],
    ["Place of Birth", details.place_of_birth],
  ].filter(([, value]) => value);

const PersonDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { info, error } = useSelector((state) => state.people);
  const dispatch = useDispatch();
  const [category, setCategory] = useState("movie");

  useEffect(() => {
    dispatch(asyncLoadPeople(id));
    return () => {
      dispatch(removePeople());
    };
  }, [dispatch, id]);
  return info ? (
    <div className="px-5 lg:px-[15%] w-screen min-h-screen h-fit bg-[#1F1E24] pb-10 lg:pb-[5%]">
      <nav className="h-[10vh] w-full text-zinc-100 flex items-center gap-10 text-2xl">
        <Link
          onClick={() => navigate(-1)}
          className="hover:text-[#6565CD] ri-arrow-left-line"
        ></Link>
      </nav>

      <div className="w-full flex flex-col lg:flex-row">
        {/* part-1 */}
        <div className="w-full lg:w-[20%]">
          <div className="flex items-center gap-5">
            <img
              className="shadow-[8px_17px_38px_2px_rgba(0,0,0,.5)] w-32 h-48 shrink-0 lg:w-auto lg:h-[40vh] lg:shrink object-cover"
              src={imageUrl(info.details.profile_path, "h632")}
              alt=""
            />
            <h1 className="lg:hidden min-w-0 break-words text-3xl text-zinc-300 font-black">
              {info.details.name}
            </h1>
          </div>
          <hr className="mt-8 lg:mt-10 mb-5 border-none h-[2px] bg-zinc-500" />

          {/* part-2 */}
          <div className="text-2xl flex gap-x-5 text-white ">
            {getLinks(info.externalid).map(([name, icon, url, linkId]) => (
              <a
                key={name}
                target="_blank"
                href={`${url}${linkId}`}
                aria-label={name}
              >
                <i className={icon}></i>
              </a>
            ))}
          </div>

          {/* personal-info */}
          <h1 className="text-2xl text-zinc-400 font-semibold my-5">
            Person Info
          </h1>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
            {getFacts(info.details).map(([label, value]) => (
              <div key={label}>
                <h2 className="text-lg text-zinc-400 font-semibold">{label}</h2>
                <p className="text-zinc-400">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* part-3 */}
        <div className="w-full mt-8 lg:mt-0 lg:w-[80%] lg:ml-[5%]">
          <h1 className="hidden lg:block text-6xl text-zinc-400 font-black my-5">
            {info.details.name}
          </h1>
          <h1 className="text-xl text-zinc-400 font-semibold mb-3">Overview</h1>
          <div className="biography text-zinc-400">
            <LongText
              key={info.details.id}
              text={info.details.biography || "No biography available."}
              clampClass="line-clamp-6"
            />
          </div>

          <h1 className="text-lg text-zinc-400 font-semibold mt-5">Summary</h1>
          <HorizontalCards data={info.combinedCredits.cast} />

          <div className="w-full flex items-center gap-5 justify-between">
            <h1 className="text-xl text-zinc-400 font-semibold">Acting</h1>

            <DropDown
              title="Category"
              value={category}
              options={["tv", "movie"]}
              func={(value) => setCategory(value)}
            />
          </div>

          <div className="list-disc text-zinc-400 w-full h-[50vh] overflow-x-hidden overflow-y-auto shadow-lg shadow-white mt-5 border-2 border-zinc-700 p-2 lg:p-5">
            {info[category + "Credits"].cast.map((item, index) => (
              <li
                key={index}
                className="hover:text-white p-5 rounded duration-300 cursor-pointer"
              >
                <Link to={`/${category}/details/${item.id}`} className="">
                  <span>
                    {" "}
                    {item.name ||
                      item.title ||
                      item.original_name ||
                      item.original_title}
                  </span>
                  <span className="block ml-5 mt-2">
                    {item.character && `Character Name : ${item.character}`}
                  </span>
                </Link>
              </li>
            ))}
          </div>
        </div>
      </div>
    </div>
  ) : error ? (
    <ErrorMessage
      message={error}
      onRetry={() => {
        dispatch(removePeople());
        dispatch(asyncLoadPeople(id));
      }}
    />
  ) : (
    <DetailSkeleton />
  );
};
export default PersonDetail;
