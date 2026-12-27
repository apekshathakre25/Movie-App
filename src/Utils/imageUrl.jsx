import noimage from "../assets/noimage.jpg";

// Builds a TMDB image link at a size that suits where it is shown.
// Sizes: https://developer.themoviedb.org/docs/image-basics
export const imageUrl = (path, size) =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : noimage;
