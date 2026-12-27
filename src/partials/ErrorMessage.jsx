import { Link } from "react-router-dom";

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div
      role="alert"
      className="w-full py-20 px-5 flex flex-col justify-center items-center gap-5 text-center"
    >
      <h2 className="text-xl lg:text-2xl text-zinc-300 font-semibold">
        {message}
      </h2>
      <div className="flex gap-5 items-center">
        <button
          type="button"
          onClick={onRetry}
          className="py-2 px-5 rounded-lg bg-[#6556CD] text-white font-semibold"
        >
          Try again
        </button>
        <Link to="/" className="text-zinc-400 hover:text-white">
          Go to homepage
        </Link>
      </div>
    </div>
  );
};

export default ErrorMessage;
