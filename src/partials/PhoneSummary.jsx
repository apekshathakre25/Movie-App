// Score, facts and overview for small screens, where they don't fit beside
// the poster.
const PhoneSummary = ({ details, date, extra }) => {
  const facts = [date, extra, details.genres.map((g) => g.name).join(", ")];

  return (
    <div className="phone-summary lg:hidden mt-8 text-white">
      <div className="flex items-center gap-3">
        {details.vote_average > 0 && (
          <span className="shrink-0 w-11 h-11 rounded-full flex justify-center items-center font-semibold bg-yellow-600">
            {(details.vote_average * 10).toFixed()}%
          </span>
        )}
        <p className="text-sm text-zinc-200">
          {facts.filter(Boolean).join(" • ")}
        </p>
      </div>
      {details.overview && (
        <>
          <h2 className="text-xl font-semibold mt-5 mb-2">Overview</h2>
          <p>{details.overview}</p>
        </>
      )}
    </div>
  );
};

export default PhoneSummary;
