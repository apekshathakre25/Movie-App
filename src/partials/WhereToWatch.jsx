import { imageUrl } from "../Utils/imageUrl";
import useCountry from "../Utils/useCountry";
import DropDown from "./DropDown";

const GROUPS = [
  { key: "flatrate", label: "Available for Platforms" },
  { key: "free", label: "Available for Free" },
  { key: "ads", label: "Available with Ads" },
  { key: "rent", label: "Available for Rent" },
  { key: "buy", label: "Available for Purchase" },
];

const countryNames = new Intl.DisplayNames(["en"], { type: "region" });

// `providers` is TMDB's list of services, grouped by country code.
const WhereToWatch = ({ providers }) => {
  const [country, setCountry] = useCountry();
  const inCountry = providers[country] || {};
  const groups = GROUPS.filter(({ key }) => inCountry[key]?.length > 0);

  // Only countries with a service for this title, plus the one chosen.
  const options = [...new Set([country, ...Object.keys(providers)])]
    .map((code) => ({ value: code, label: countryNames.of(code) }))
    .sort((a, b) => a.label.localeCompare(b.label));

  return (
    <section className="where-to-watch w-full lg:w-[80%] flex flex-col gap-y-5 mt-10 lg:mt-20 text-white">
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-10">
        <h2 className="text-xl font-semibold whitespace-nowrap">
          Where to Watch
        </h2>
        <DropDown
          title="Country"
          value={country}
          options={options}
          func={setCountry}
        />
      </div>

      {groups.map(({ key, label }) => (
        <div key={key} className="flex flex-wrap gap-3 lg:gap-5 items-center">
          <h3 className="w-full lg:w-48">{label}</h3>
          {inCountry[key].map((provider) => (
            <img
              key={provider.provider_id}
              title={provider.provider_name}
              className="w-[5vh] h-[5vh] object-cover rounded-md"
              src={imageUrl(provider.logo_path, "w92")}
              alt={provider.provider_name}
            />
          ))}
        </div>
      ))}

      {groups.length === 0 ? (
        <p className="text-zinc-300">
          No streaming, rent or purchase options found for{" "}
          {countryNames.of(country)}.
        </p>
      ) : (
        <p className="text-sm text-zinc-400">Availability data by JustWatch</p>
      )}
    </section>
  );
};

export default WhereToWatch;
