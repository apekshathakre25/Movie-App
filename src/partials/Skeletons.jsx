// Grey placeholders in the shape of the content that is still loading.

const Block = ({ className }) => (
  <div
    className={`bg-zinc-700/70 rounded-md motion-safe:animate-pulse ${className}`}
  ></div>
);

const times = (count, render) => Array.from({ length: count }, (_, i) => render(i));

// Same layout as Card.
export const CardSkeletons = ({ count = 10 }) => (
  <div
    role="status"
    aria-label="Loading"
    className="skeleton flex flex-wrap w-full px-[5%] justify-center"
  >
    {times(count, (i) => (
      <div key={i} className="w-[25vh] mr-[5%] mb-[5%]">
        <Block className="w-full h-[40vh]" />
        <Block className="w-3/4 h-5 mt-3" />
      </div>
    ))}
  </div>
);

// Same layout as HorizontalCards.
export const RowSkeleton = () => (
  <div
    role="status"
    aria-label="Loading"
    className="skeleton w-full flex overflow-hidden mb-4 p-4"
  >
    {times(7, (i) => (
      <Block
        key={i}
        className="min-w-[40%] lg:min-w-[15%] h-[35vh] mr-5 mb-5"
      />
    ))}
  </div>
);

export const BannerSkeleton = () => (
  <div
    role="status"
    aria-label="Loading"
    className="skeleton w-full h-[50vh] flex flex-col justify-end p-[5%] bg-zinc-900"
  >
    <Block className="w-2/3 lg:w-1/3 h-10" />
    <Block className="w-full lg:w-2/3 h-5 mt-4" />
    <Block className="w-1/2 h-5 mt-2" />
    <Block className="w-36 h-12 mt-6" />
  </div>
);

// Movie, TV and person pages: a picture with text beside it.
export const DetailSkeleton = () => (
  <div
    role="status"
    aria-label="Loading"
    className="skeleton w-screen min-h-screen px-5 lg:px-[10%] pt-[10vh]"
  >
    <div className="flex gap-[5%]">
      <Block className="shrink-0 w-[20vh] lg:w-[33vh] h-[30vh] lg:h-[50vh]" />
      <div className="flex-1">
        <Block className="w-2/3 h-10" />
        <Block className="w-1/2 h-5 mt-6" />
        <Block className="w-full h-5 mt-10" />
        <Block className="w-full h-5 mt-3" />
        <Block className="w-3/4 h-5 mt-3" />
      </div>
    </div>
    <Block className="w-full h-[25vh] mt-16" />
  </div>
);
