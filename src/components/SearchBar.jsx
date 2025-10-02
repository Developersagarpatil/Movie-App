import React from "react";

const SearchBar = ({ search, setSearch, handleSearch }) => {
  return (
    <div className="flex justify-center items-center gap-2 mb-6">
      <input
        type="text"
        placeholder="Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="px-4 py-2 rounded-md w-96 outline-none"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
      >
        🔍 Search
      </button>
    </div>
  );
};

export default SearchBar;
