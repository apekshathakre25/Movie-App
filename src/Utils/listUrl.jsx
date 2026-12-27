// TMDB's ready-made lists (popular, top rated...) can't be filtered. When a
// filter is on, we ask /discover for the same kind of list instead.

const dayFromNow = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

const categoryParams = (category) => {
  switch (category) {
    case "top_rated":
      return { sort_by: "vote_average.desc", "vote_count.gte": 200 };
    case "now_playing":
      return {
        "primary_release_date.gte": dayFromNow(-45),
        "primary_release_date.lte": dayFromNow(0),
      };
    case "upcoming":
      return {
        "primary_release_date.gte": dayFromNow(1),
        "primary_release_date.lte": dayFromNow(60),
      };
    case "airing_today":
      return { "air_date.gte": dayFromNow(0), "air_date.lte": dayFromNow(0) };
    case "on_the_air":
      return { "air_date.gte": dayFromNow(0), "air_date.lte": dayFromNow(7) };
    default:
      return {};
  }
};

export const listUrl = (mediaType, category, { genre, year, rating }) => {
  if (!genre && !year && !rating) return `/${mediaType}/${category}`;

  const params = { sort_by: "popularity.desc" };
  if (genre) params.with_genres = genre;
  if (year) {
    params[mediaType === "movie" ? "primary_release_year" : "first_air_date_year"] = year;
  }
  if (rating) {
    params["vote_average.gte"] = rating;
    // Skip titles rated highly by only a handful of people.
    params["vote_count.gte"] = 50;
  }
  Object.assign(params, categoryParams(category));

  return `/discover/${mediaType}?${new URLSearchParams(params)}`;
};
