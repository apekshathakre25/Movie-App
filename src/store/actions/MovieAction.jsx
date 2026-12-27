export { removeMovie } from "../reducers/MovieSlice";
import axios from "../../Utils/Axios";
import { loadMovie, failMovie } from "../reducers/MovieSlice";

export const asyncLoadMovie = (id) => async (dispatch) => {
  try {
    // One request for the details plus everything else the page shows.
    const { data } = await axios.get(`/movie/${id}`, {
      params: {
        append_to_response:
          "external_ids,recommendations,similar,translations,videos,watch/providers,credits,reviews",
      },
    });

    let the_Data = {
      details: data,
      cast: data.credits.cast,
      reviews: data.reviews.results,
      externalid: data.external_ids,
      recommendations: data.recommendations.results,
      similar: data.similar.results,
      translations: data.translations.translations.map((t) => t.english_name),
      videos: data.videos.results.find((video) => video.type === "Trailer"),
      watchproviders: data["watch/providers"].results,
    };

    dispatch(loadMovie(the_Data));
  } catch (error) {
    console.error(error);
    dispatch(failMovie("Could not load these details. Please try again."));
  }
};
