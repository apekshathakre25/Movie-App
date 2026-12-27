import { useNavigate } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";
import TopNav from "./TopNav";
import Card from "./Card";
import ErrorMessage from "./ErrorMessage";
import { CardSkeletons } from "./Skeletons";

// Shared layout for the list pages. The header stays on screen while the list
// loads, so the filters keep their selection. Pass one or two dropdowns as
// children, or a longer set as `filters` to give them their own row.
const ListPage = ({
  title,
  list,
  mediaType,
  filters,
  emptyMessage = "Nothing to show.",
  children,
}) => {
  const navigate = useNavigate();
  const { items, hasMore, error, loadMore } = list;

  return (
    <div className="w-screen h-screen">
      <div className="w-full px-[5%] pt-4 lg:pt-0 flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 lg:mb-10">
        <h1 className="text-2xl text-zinc-400 font-semibold whitespace-nowrap">
          <i
            onClick={() => navigate(-1)}
            className="hover:text-[#6565CD] ri-arrow-left-line"
          ></i>
          {title}
        </h1>
        <div className="flex flex-col lg:flex-row lg:items-center w-full lg:w-[80%]">
          <TopNav />
          {children && <div className="flex gap-4 lg:flex-1">{children}</div>}
        </div>
      </div>

      {filters && (
        <div className="px-[5%] mb-8 lg:mb-10 grid grid-cols-2 gap-4 lg:flex lg:items-center">
          {filters}
        </div>
      )}

      {items.length > 0 && (
        <InfiniteScroll
          dataLength={items.length}
          next={loadMore}
          hasMore={hasMore && !error}
          loader={<CardSkeletons />}
        >
          <Card data={items} title={mediaType} />
        </InfiniteScroll>
      )}
      {error && <ErrorMessage message={error} onRetry={loadMore} />}
      {items.length === 0 && !error && hasMore && <CardSkeletons count={20} />}
      {items.length === 0 && !error && !hasMore && (
        <p className="py-20 px-5 text-center text-xl text-zinc-400">
          {emptyMessage}
        </p>
      )}
    </div>
  );
};

export default ListPage;
