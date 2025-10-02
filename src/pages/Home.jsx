import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "https://api.imdbapi.dev/titles";

const genresList = ["All Genres", "Drama", "Action", "Comedy", "Romance"];

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All Genres");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(API_BASE);
        const data = await res.json();
        setMovies(data.titles || []);
        setFiltered(data.titles || []);
      } catch (err) {
        setMovies([]);
        setFiltered([]);
      }
    };
    fetchMovies();
  }, []);

  useEffect(() => {
    let result = movies;
    if (selectedGenre !== "All Genres") {
      result = result.filter(movie => movie.genres?.includes(selectedGenre));
    }
    if (search.trim() !== "") {
      result = result.filter(movie =>
        movie.primaryTitle.toLowerCase().includes(search.toLowerCase())
      );
    }
    setFiltered(result);
  }, [search, selectedGenre, movies]);


  return (
    <div className="min-h-screen bg-[#204034] p-6 text-white">
      {/* Search and Genre filter */}
      <div className="flex flex-wrap gap-4 mb-8">
        <input
          type="text"
          placeholder="Search movies..."
          className="flex-grow rounded bg-[#223631] px-5 py-3 text-lg outline-none"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          className="rounded bg-[#223631] px-3 py-3 text-white"
          style={{ minWidth: 160 }}
          value={selectedGenre}
          onChange={e => setSelectedGenre(e.target.value)}
        >
          {genresList.map(genre => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
      </div>

      {/* Movies grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-7">
        {filtered.map(movie => (
         <div
             key={movie.id}
             onClick={() => navigate(`/details/${movie.id}`, { state: { movie } })}
             className="bg-[#284d3c] rounded-xl shadow-md p-2 flex flex-col cursor-pointer hover:scale-105 transition-transform duration-150"
         >
        <img
             src={movie.primaryImage?.url}
             alt={movie.primaryTitle}
             className="w-full h-80 object-cover rounded-xl mb-2"
        />

            <h2 className="text-lg font-bold">{movie.primaryTitle}</h2>
            <p className="text-sm text-gray-300 mb-1">Release: {movie.startYear}</p>

            {/* Yahan rating badge card ke niche dikhayenge */}
        <div className="flex justify-between items-center text-xs mt-auto pt-2 border-t border-gray-600">
        <span className="bg-yellow-400 text-black font-bold px-2 py-1 rounded">
            {movie.rating?.aggregateRating ?? "N/A"}
        </span>
        <span className="bg-purple-700 text-white px-2 py-0.5 rounded capitalize">
            {movie.type}
        </span>
        <span className="text-gray-400">
            {movie.rating?.voteCount?.toLocaleString() ?? "N/A"} votes
        </span>
        </div>
        </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
