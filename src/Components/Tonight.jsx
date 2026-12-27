import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import DropDown from "../partials/DropDown";
import TonightPicks from "../partials/TonightPicks";
import TopNav from "../partials/TopNav";
import { imageUrl } from "../Utils/imageUrl";
import { MOODS, TIMES, tonightUrl } from "../Utils/tonight";
import useCountry from "../Utils/useCountry";
import {
  useMyServices,
  useServiceList,
  useStreamingCountries,
} from "../Utils/useStreaming";
import useTonightPicks from "../Utils/useTonightPicks";

const FIRST_SERVICES = 12;

const Chip = ({ selected, onClick, children }) => (
  <button
    type="button"
    aria-pressed={selected}
    onClick={onClick}
    className={`flex items-center gap-2 py-2 px-4 rounded-full border duration-300 ${
      selected
        ? "bg-[#6556CD] border-[#6556CD] text-white"
        : "bg-zinc-800 border-zinc-700 text-zinc-300 hover:border-zinc-400"
    }`}
  >
    {children}
  </button>
);

const Question = ({ title, children }) => (
  <section className="mt-8">
    <h2 className="text-xl font-semibold text-white mb-4">{title}</h2>
    <div className="flex flex-wrap gap-3">{children}</div>
  </section>
);

const Tonight = () => {
  document.title = "MOVIE-APP | TONIGHT";
  const navigate = useNavigate();
  // Mood and time live in the page address, so Back keeps them.
  const [params, setParams] = useSearchParams();
  const choice = (name, list) =>
    list.some(({ id }) => id === params.get(name)) ? params.get(name) : "any";
  const mood = choice("mood", MOODS);
  const time = choice("time", TIMES);
  const choose = (name, value) => {
    const next = new URLSearchParams(params);
    next.set(name, value);
    setParams(next, { replace: true });
  };

  const [country, setCountry] = useCountry();
  const countries = useStreamingCountries();
  const serviceList = useServiceList(country);
  const [myServices, setMyServices] = useMyServices();
  const [showAll, setShowAll] = useState(false);
  // Saved services that don't exist in this country are ignored here.
  const services = myServices.filter((id) =>
    serviceList?.some((service) => service.provider_id === id)
  );
  const toggleService = (id) =>
    setMyServices(
      myServices.includes(id)
        ? myServices.filter((saved) => saved !== id)
        : [...myServices, id]
    );
  // Chosen services always stay visible, even in the short list.
  const shownServices = serviceList?.filter(
    ({ provider_id }, index) =>
      showAll || index < FIRST_SERVICES || services.includes(provider_id)
  );

  const { movies, hasOthers, loading, error, pick } = useTonightPicks(
    tonightUrl({ mood, time, country, services })
  );

  // Bring new suggestions into view, but not when coming back to old ones.
  const results = useRef(null);
  const asked = useRef(false);
  useEffect(() => {
    if (asked.current && movies) {
      asked.current = false;
      results.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [movies]);
  const ask = () => {
    asked.current = true;
    pick();
  };

  const countryOptions = countries.some((c) => c.iso_3166_1 === country)
    ? countries.map((c) => ({ value: c.iso_3166_1, label: c.english_name }))
    : [country, ...countries.map((c) => ({ value: c.iso_3166_1, label: c.english_name }))];

  return (
    <div className="w-screen min-h-screen h-fit px-[5%] pb-16 bg-[#1F1E24] text-zinc-300">
      <div className="pt-4 lg:pt-0 flex flex-col lg:flex-row lg:items-center">
        <div className="text-2xl text-zinc-400 font-semibold whitespace-nowrap">
          <button
            type="button"
            aria-label="Back"
            onClick={() => navigate(-1)}
            className="hover:text-[#6565CD] ri-arrow-left-line"
          ></button>
          Tonight
        </div>
        <TopNav />
      </div>

      <div className="max-w-6xl mx-auto">
        <h1 className="mt-6 text-3xl lg:text-5xl font-black text-white">
          What should I watch tonight?
        </h1>
        <p className="mt-3 text-lg">
          Answer three quick questions and get three movies you can stream now.
        </p>

        <Question title="What are you in the mood for?">
          {MOODS.map(({ id, label, icon }) => (
            <Chip
              key={id}
              selected={mood === id}
              onClick={() => choose("mood", id)}
            >
              <i className={icon}></i>
              {label}
            </Chip>
          ))}
        </Question>

        <Question title="How much time do you have?">
          {TIMES.map(({ id, label }) => (
            <Chip
              key={id}
              selected={time === id}
              onClick={() => choose("time", id)}
            >
              {label}
            </Chip>
          ))}
        </Question>

        <Question title="Where can you watch?">
          <div className="w-full">
            <DropDown
              title="Country"
              value={country}
              options={countryOptions}
              func={setCountry}
            />
          </div>
          {!serviceList && <p>Loading services...</p>}
          {serviceList?.length === 0 && (
            <p>
              We couldn&apos;t find a list of services here, so suggestions can
              come from any of them.
            </p>
          )}
          {serviceList?.length > 0 && (
            <>
              <Chip
                selected={services.length === 0}
                onClick={() => setMyServices([])}
              >
                Any service
              </Chip>
              {shownServices.map(({ provider_id, provider_name, logo_path }) => (
                <Chip
                  key={provider_id}
                  selected={services.includes(provider_id)}
                  onClick={() => toggleService(provider_id)}
                >
                  <img
                    src={imageUrl(logo_path, "w92")}
                    alt=""
                    className="w-6 h-6 rounded"
                  />
                  {provider_name}
                </Chip>
              ))}
              {serviceList.length > FIRST_SERVICES && (
                <button
                  type="button"
                  onClick={() => setShowAll(!showAll)}
                  className="py-2 px-3 text-[#a59bff] hover:text-white"
                >
                  {showAll ? "Show fewer" : `Show all ${serviceList.length}`}
                </button>
              )}
            </>
          )}
        </Question>

        {!movies && (
          <button
            type="button"
            disabled={loading || !serviceList}
            onClick={ask}
            className="mt-10 w-full lg:w-auto py-4 px-10 rounded-lg bg-[#6556CD] hover:bg-[#7a6be0] disabled:opacity-60 duration-300 text-lg text-white font-semibold"
          >
            {loading ? "Finding movies..." : "Find me a movie"}
          </button>
        )}

        {error && (
          <p role="alert" className="mt-5 text-red-400">
            Something went wrong. Please try again.
          </p>
        )}

        <div ref={results} className="results pt-10">
          {movies?.length === 0 && (
            <p className="text-lg">
              No movies match all of that. Try another mood, more time or more
              services.
            </p>
          )}
          {movies?.length > 0 && (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-white">
                  Tonight&apos;s picks
                </h2>
                {hasOthers && (
                  <button
                    type="button"
                    disabled={loading}
                    onClick={ask}
                    className="py-2 px-5 rounded-lg bg-[#6556CD] hover:bg-[#7a6be0] disabled:opacity-60 duration-300 text-white font-semibold"
                  >
                    <i className="ri-refresh-line mr-2"></i>
                    {loading ? "Finding..." : "Try others"}
                  </button>
                )}
              </div>
              <TonightPicks movies={movies} />
              <p className="mt-5 text-sm text-zinc-500">
                Availability data by JustWatch
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tonight;
