import { useState } from "react";
import LongText from "./LongText";
import SectionTitle from "./SectionTitle";

const FIRST_SHOWN = 3;

const Review = ({ review }) => {
  const rating = review.author_details?.rating;

  return (
    <article className="bg-black/50 rounded-lg p-5 text-white">
      <div className="flex flex-wrap items-center gap-x-3 mb-3">
        <h3 className="font-semibold text-lg">{review.author}</h3>
        {rating > 0 && (
          <span className="text-yellow-500">
            <i className="ri-star-fill"></i> {rating}/10
          </span>
        )}
        <span className="text-sm text-zinc-400">
          {review.created_at?.slice(0, 10)}
        </span>
      </div>
      <LongText text={review.content} />
    </article>
  );
};

const Reviews = ({ reviews }) => {
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? reviews : reviews.slice(0, FIRST_SHOWN);

  return (
    <section className="reviews">
      <SectionTitle>Reviews</SectionTitle>
      {reviews.length === 0 ? (
        <p className="p-4 text-center text-zinc-400">No reviews yet.</p>
      ) : (
        <div className="flex flex-col gap-4 py-4">
          {shown.map((review) => (
            <Review key={review.id} review={review} />
          ))}
          {reviews.length > FIRST_SHOWN && (
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="mx-auto py-2 px-5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white duration-300"
            >
              {showAll ? "Show fewer" : `Show all ${reviews.length} reviews`}
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default Reviews;
