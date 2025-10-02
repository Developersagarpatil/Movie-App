import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition transform duration-200">
      <img
        src={movie.image}
        alt={movie.title}
        className="w-full h-72 object-cover"
      />
      <div className="p-3">
        <span className="text-xs bg-black text-white px-2 py-1 rounded">
          {movie.genre}
        </span>
        <h2 className="text-white mt-2 font-semibold">{movie.title}</h2>
      </div>
    </div>
  );
};

export default MovieCard;
