// Choices for the "What should I watch tonight?" page, and the TMDB search
// they turn into. In genre lists, "|" means "or" and "," means "and".

export const MOODS = [
  { id: "any", label: "Surprise me", icon: "ri-magic-line" },
  { id: "laugh", label: "Make me laugh", icon: "ri-emotion-laugh-line", genres: "35", without: "27,53" },
  { id: "cozy", label: "Feel good", icon: "ri-heart-line", genres: "10749|10751|10402", without: "27,53,80" },
  { id: "thrill", label: "On the edge", icon: "ri-spy-line", genres: "53|80|9648", without: "27" },
  { id: "action", label: "Big adventure", icon: "ri-sword-line", genres: "28|12" },
  { id: "scare", label: "Scare me", icon: "ri-ghost-line", genres: "27" },
  { id: "deep", label: "Something deep", icon: "ri-drop-line", genres: "18", without: "35,28,27" },
  { id: "escape", label: "Another world", icon: "ri-rocket-line", genres: "878|14", without: "27" },
  { id: "learn", label: "Teach me", icon: "ri-lightbulb-line", genres: "99" },
];

export const TIMES = [
  { id: "any", label: "All night" },
  { id: "90", label: "Up to 1h 30m" },
  { id: "120", label: "Up to 2 hours" },
  { id: "150", label: "Up to 2h 30m" },
];

export const tonightUrl = ({ mood, time, country, services }) => {
  const { genres, without } = MOODS.find(({ id }) => id === mood);
  const params = new URLSearchParams({
    sort_by: "popularity.desc",
    // Well liked, by enough people for the score to mean something.
    "vote_average.gte": 6.5,
    "vote_count.gte": 100,
    // Leaves out short films.
    "with_runtime.gte": 40,
    // Only movies that can be streamed there without renting or buying.
    watch_region: country,
    with_watch_monetization_types: "flatrate|free|ads",
  });
  if (genres) params.set("with_genres", genres);
  if (without) params.set("without_genres", without);
  if (time !== "any") params.set("with_runtime.lte", time);
  if (services.length > 0) params.set("with_watch_providers", services.join("|"));
  return `/discover/movie?${params}`;
};
