export { removePeople } from "../reducers/PeopleSlice";
import axios from "../../Utils/Axios";
import { loadPeople, failPeople } from "../reducers/PeopleSlice";

export const asyncLoadPeople = (id) => async (dispatch) => {
  try {
    // One request for the details plus everything else the page shows.
    const { data } = await axios.get(`/person/${id}`, {
      params: {
        append_to_response:
          "external_ids,combined_credits,tv_credits,movie_credits",
      },
    });

    let the_Data = {
      details: data,
      externalid: data.external_ids,
      combinedCredits: data.combined_credits,
      tvCredits: data.tv_credits,
      movieCredits: data.movie_credits,
    };

    dispatch(loadPeople(the_Data));
  } catch (error) {
    console.error(error);
    dispatch(failPeople("Could not load these details. Please try again."));
  }
};
