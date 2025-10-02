import React from "react";

const GenreFilter = ({ genres, selectedGenre, setSelectedGenre }) => {
  return (
    <div className="flex justify-center mb-6">
      <select
        value={selectedGenre}
        onChange={(e) => setSelectedGenre(e.target.value)}
        className="px-4 py-2 rounded-md shadow bg-white"
      >
        <option value="">All Genres</option>
        {genres.map((genre, index) => (
          <option key={index} value={genre}>
            {genre}
          </option>
        ))}
      </select>
    </div>
  );
};

export default GenreFilter;
