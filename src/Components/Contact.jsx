import { useNavigate } from "react-router-dom";

const REPO = "https://github.com/apekshathakre25/Movie-App";

const TOPICS = [
  {
    title: "Something not working?",
    text: "Report it on GitHub. Say which page you were on and what happened.",
    link: `${REPO}/issues`,
    label: "Report a problem",
  },
  {
    title: "Want to see the code?",
    text: "The project is on GitHub. Ideas and suggestions are welcome too.",
    link: REPO,
    label: "View on GitHub",
  },
  {
    title: "Wrong movie or person details?",
    text: "Titles, pictures and biographies come from TMDB, where anyone can suggest a correction.",
    link: "https://www.themoviedb.org",
    label: "Go to TMDB",
  },
];

const Contact = () => {
  const navigate = useNavigate();
  document.title = "MOVIE-APP | CONTACT";

  return (
    <div className="w-screen min-h-screen h-fit px-5 pb-16 bg-[#1F1E24]">
      <h1 className="text-2xl text-zinc-400 font-semibold pt-10 lg:ml-10">
        <button
          type="button"
          aria-label="Back to homepage"
          onClick={() => navigate("/")}
          className="hover:text-[#6565CD] ri-arrow-left-line"
        ></button>
        Contact
      </h1>

      <div className="max-w-3xl mx-auto mt-10 flex flex-col gap-5">
        {TOPICS.map(({ title, text, link, label }) => (
          <section key={title} className="rounded-lg bg-zinc-800 p-6">
            <h2 className="text-xl lg:text-2xl font-semibold text-white">
              {title}
            </h2>
            <p className="mt-2 text-zinc-300">{text}</p>
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-5 py-2 px-5 rounded-lg bg-[#6556CD] hover:bg-[#7a6be0] duration-300 text-white font-semibold"
            >
              {label}
            </a>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Contact;
