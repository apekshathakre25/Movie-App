import { useSearchParams } from "react-router-dom";
import { listUrl } from "../Utils/listUrl";
import useGenres from "../Utils/useGenres";
import usePagedList from "../Utils/usePagedList";
import DropDown from "./DropDown";
import ListPage from "./ListPage";

const FILTERS = ["genre", "year", "rating"];
// These lists only cover current dates, so they can't be combined with a year.
const DATED_CATEGORIES = ["now_playing", "upcoming"];
const FIRST_YEAR = 1950;

const thisYear = new Date().getFullYear();
const years = Array.from({ length: thisYear - FIRST_YEAR + 1 }, (_, i) =>
  String(thisYear - i)
);

// Movies and TV shows page: a category plus genre, year and rating filters.
// Choices live in the page address, so Back returns to the same list.
const FilteredList = ({ title, mediaType, categories, defaultCategory }) => {
  const [params, setParams] = useSearchParams();
  const genres = useGenres(mediaType);

  const requested = params.get("category");
  const category = categories.includes(requested) ? requested : defaultCategory;
  const [genre, year, rating] = FILTERS.map((name) => params.get(name) || "");
  const filtered = Boolean(genre || year || rating);
  const list = usePagedList(
    listUrl(mediaType, category, { genre, year, rating })
  );

  document.title = `MOVIE-APP | ${title.toUpperCase()} ${category.toUpperCase()}`;

  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([name, value]) =>
      value ? next.set(name, value) : next.delete(name)
    );
    setParams(next, { replace: true });
  };

  const changeCategory = (value) =>
    update({
      category: value,
      ...(DATED_CATEGORIES.includes(value) && { year: "" }),
    });

  const changeYear = (value) =>
    update({
      year: value,
      ...(value &&
        DATED_CATEGORIES.includes(category) && { category: "popular" }),
    });

  const filters = (
    <>
      <DropDown
        title="Category"
        value={category}
        options={categories}
        func={changeCategory}
      />
      <DropDown
        title="Genre"
        value={genre}
        options={[
          { value: "", label: "All genres" },
          ...genres.map((g) => ({ value: String(g.id), label: g.name })),
        ]}
        func={(value) => update({ genre: value })}
      />
      <DropDown
        title="Year"
        value={year}
        options={[{ value: "", label: "Any year" }, ...years]}
        func={changeYear}
      />
      <DropDown
        title="Rating"
        value={rating}
        options={[
          { value: "", label: "Any rating" },
          ...["9", "8", "7", "6", "5"].map((n) => ({
            value: n,
            label: `${n}0% and up`,
          })),
        ]}
        func={(value) => update({ rating: value })}
      />
      {filtered && (
        <button
          type="button"
          onClick={() => update({ genre: "", year: "", rating: "" })}
          className="col-span-2 py-2 text-zinc-400 hover:text-white whitespace-nowrap"
        >
          Clear filters
        </button>
      )}
    </>
  );

  return (
    <ListPage
      title={title}
      list={list}
      mediaType={mediaType}
      filters={filters}
      emptyMessage="Nothing matches these filters. Try changing or clearing them."
    />
  );
};

export default FilteredList;
