import React from "react";
import { Link } from "react-router-dom";

const Header = ({ data }) => {
  return (
    <div
      style={{
        background: `linear-gradient(rgba(0,0,0,.2), rgba(0,0,0,.5), rgba(0,0,0,.7)), url(https://image.tmdb.org/t/p/original/${
          data.backdrop_path || data.profile_path
        })`,
        backgroundPosition: "top 10%",
        backgroundSize: "cover",
      }}
      className="w-full h-[50vh] flex flex-col justify-end items-start p-[5%]"
    >
      <h1 className="text-2xl lg:text-5xl font-black text-white">
        {" "}
        {data.name || data.title || data.original_name || data.original_title}
      </h1>
      <p className="w-full lg:w-[80%] mt-3 text-white mb-3">
        {data?.overview?.slice(0, 200)}...
        <Link
          to={`/${data.media_type}/details/${data.id}`}
          className="text-blue-400"
        >
          More
        </Link>
      </p>
      <p className="text-white flex gap-3">
        <i className="text-yellow-500 ri-megaphone-fill"></i>{" "}
        {data.release_date || "No Information"}
        <i className="text-yellow-500 ri-album-fill"></i>{" "}
        {data.media_type.toUpperCase()}
      </p>
      <Link
        to={`/${data.media_type}/details/${data.id}/trailer`}
        className="p-2 rounded-lg bg-[#6556CD] lg:p-4 lg:rounded text-white font-semibold mt-5"
      >
        Watch Trailer
      </Link>
    </div>
  );
};

export default Header;
