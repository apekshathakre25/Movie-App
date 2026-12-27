import { Link } from "react-router-dom";
import { imageUrl } from "../Utils/imageUrl";
import SectionTitle from "./SectionTitle";

const MAX_CAST = 20;

const Cast = ({ cast }) => {
  if (cast.length === 0) return null;

  return (
    <section className="cast">
      <SectionTitle>Cast</SectionTitle>
      <div className="flex gap-5 overflow-x-auto p-4">
        {cast.slice(0, MAX_CAST).map((person) => {
          // Movies give one character, TV shows give a list of roles.
          const character = person.character || person.roles?.[0]?.character;
          return (
            <Link
              key={person.id}
              to={`/person/details/${person.id}`}
              className="shrink-0 w-28 lg:w-36 text-white hover:text-[#a59bff] duration-300"
            >
              <img
                className="w-full h-40 lg:h-52 object-cover rounded-md"
                src={imageUrl(person.profile_path, "w185")}
                loading="lazy"
                alt=""
              />
              <p className="mt-2 font-semibold">{person.name}</p>
              {character && (
                <p className="text-sm text-zinc-400">{character}</p>
              )}
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Cast;
