import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

const Details = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(location.state?.movie || null);
  const [loading, setLoading] = useState(!movie);

  useEffect(() => {
    if (!movie && id) {
      const fetchDetail = async () => {
        try {
          const res = await fetch(`https://api.imdbapi.dev/titles/${id}`);
          const data = await res.json();
          setMovie(Object.keys(data).length ? data : null);
        } finally {
          setLoading(false);
        }
      };
      fetchDetail();
    } else {
      setLoading(false);
    }
  }, [id, movie]);

  if (loading) return <p className="text-white">Loading...</p>;
  if (!movie) return <p className="text-red-500">Movie not found</p>;

  return (
    <div className="min-h-screen bg-[#204034] p-8 text-white">
      <button
        className="text-green-400 flex items-center mb-8"
        onClick={() => navigate(-1)}
      >
        <span className="mr-2">&#8592;</span>
        Back to Results
      </button>
      <div className="flex flex-col md:flex-row gap-10">
        <img
          src={movie.primaryImage?.url}
          alt={movie.primaryTitle}
          className="rounded-xl w-72 h-[410px] object-cover"
        />
        <div className="flex-1 flex flex-col">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-5xl font-extrabold mb-3">{movie.primaryTitle}</h1>
              <div className="text-lg text-gray-300 flex flex-wrap gap-2 mb-2">
                <span>{movie.startYear}</span>
                <span>•</span>
                <span>{movie.type}</span>
                <span>•</span>
                <span>
                  {movie.runtimeSeconds ? `${Math.floor(movie.runtimeSeconds / 60)}m` : ""}
                </span>
              </div>
              <div className="flex gap-2 mb-5 flex-wrap">
                {(movie.genres || []).map(genre => (
                  <span
                    key={genre}
                    className="bg-green-700 text-white px-4 py-1 rounded-full text-sm font-semibold"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-right">
              <span className="text-green-300 text-4xl font-bold">
                {movie.rating?.aggregateRating ? movie.rating.aggregateRating.toFixed(1) : "N/A"}
              </span>
              <div className="text-green-200 text-sm">
                {movie.rating?.voteCount?.toLocaleString() ?? "N/A"} votes
              </div>
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-2 mt-3">Synopsis</h2>
          <p className="mb-3 text-gray-100">{movie.plot}</p>
          {/* Example extras */}
          <div className="flex gap-16 mt-6">
            <div>
              <div className="text-green-400 font-semibold">Countrys</div>
              <div className="text-white">United Kingdom</div> {/* API pe depend karega */}
            </div>
            <div>
              <div className="text-green-400 font-semibold">Language</div>
              <div className="text-white">English</div> {/* API pe depend karega */}
            </div>
          </div>
          <div className="flex gap-6 mt-8">
            <button className="bg-green-600 rounded-xl px-7 py-3 font-semibold hover:bg-green-700">
              Add to Watchlist
            </button>
            <button className="bg-[#214d40] rounded-xl px-7 py-3 font-semibold hover:bg-green-700">
              Rate This Title
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
