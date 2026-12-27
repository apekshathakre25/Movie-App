export { removeTv } from "../reducers/TvSlice";
import axios from "../../Utils/Axios";
import { loadTv, failTv } from "../reducers/TvSlice";

export const asyncLoadTV = (id) => async (dispatch) => {
  try {
    // One request for the details plus everything else the page shows.
    const { data } = await axios.get(`/tv/${id}`, {
      params: {
        append_to_response:
          "external_ids,recommendations,similar,translations,videos,watch/providers,aggregate_credits,reviews",
      },
    });

    let the_Data = {
      details: data,
      cast: data.aggregate_credits.cast,
      reviews: data.reviews.results,
      externalid: data.external_ids,
      recommendations: data.recommendations.results,
      similar: data.similar.results,
      translations: data.translations.translations.map((t) => t.english_name),
      videos: data.videos.results.find((video) => video.type === "Trailer"),
      watchproviders: data["watch/providers"].results,
    };

    dispatch(loadTv(the_Data));
  } catch (error) {
    console.error(error);
    dispatch(failTv("Could not load these details. Please try again."));
  }
};
