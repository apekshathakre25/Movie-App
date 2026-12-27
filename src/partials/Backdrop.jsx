import { imageUrl } from "../Utils/imageUrl";

// Background picture for the detail pages. It stays still while the page
// scrolls, so long pages don't stretch it. The parent needs `isolate`.
const Backdrop = ({ path }) => (
  <div
    className="fixed inset-0 -z-10 bg-cover bg-center"
    style={{
      backgroundImage: `linear-gradient(rgba(0,0,0,.4), rgba(0,0,0,.6), rgba(0,0,0,.8))${
        path ? `, url(${imageUrl(path, "w1280")})` : ""
      }`,
    }}
  ></div>
);

export default Backdrop;
