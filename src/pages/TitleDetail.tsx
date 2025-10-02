import React, { useState } from "react";
import sampleTitles from "../data/sampleTitles.json";
import { useParams } from "react-router-dom";
import { useWatchlistStore } from "../store/watchlist";

interface Title {
  id: string;
  title: string;
  posterUrl: string;
  rating: number;
  genres: string[];
  year: number;
  cast: string[];
  description: string;
}

const TitleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const title = (sampleTitles as Title[]).find((t) => t.id === id);
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlistStore();
  const [showPlayer, setShowPlayer] = useState(false);

  if (!title) {
    return <div className="max-w-3xl mx-auto p-6 text-center">Title not found.</div>;
  }

  const inWatchlist = watchlist.includes(title.id);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <img
          src={title.posterUrl}
          alt={title.title}
          className="w-full md:w-72 h-96 object-cover rounded-lg shadow-lg"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{title.title}</h1>
          <div className="flex items-center gap-4 mb-2">
            <span className="bg-yellow-500 text-black font-bold px-2 py-1 rounded text-sm">{title.rating}</span>
            <span className="text-neutral-400 text-sm">{title.year}</span>
            <span className="text-neutral-400 text-sm">{title.genres.join(", ")}</span>
          </div>
          <p className="mb-4 text-neutral-200">{title.description}</p>
          <div className="mb-4">
            <span className="font-semibold text-neutral-300">Cast: </span>
            <span className="text-neutral-400">{title.cast.join(", ")}</span>
          </div>
          <div className="flex gap-4 mt-4">
            <button
              className="px-6 py-2 bg-red-600 rounded text-white font-semibold hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              onClick={() => setShowPlayer(true)}
              aria-label={`Play ${title.title}`}
            >
              Play
            </button>
            <button
              className={`px-6 py-2 rounded font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${inWatchlist ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-neutral-700 text-white hover:bg-green-700'}`}
              onClick={() => inWatchlist ? removeFromWatchlist(title.id) : addToWatchlist(title.id)}
              aria-label={inWatchlist ? `Remove ${title.title} from Watchlist` : `Add ${title.title} to Watchlist`}
            >
              {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
            </button>
          </div>
        </div>
      </div>
      {/* Player Modal Placeholder */}
      {showPlayer && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center">
          <div className="bg-neutral-900 rounded-lg p-6 max-w-lg w-full relative">
            <button
              className="absolute top-3 right-3 text-white text-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              onClick={() => setShowPlayer(false)}
              aria-label="Close Player"
            >
              &times;
            </button>
            <div className="flex flex-col items-center">
              <img src={title.posterUrl} alt={title.title} className="w-48 h-72 object-cover rounded mb-4" />
              <h3 className="text-xl font-bold mb-2">{title.title}</h3>
              <div className="w-full flex justify-center gap-4 mt-4">
                <button
                  className="px-4 py-2 bg-red-600 rounded text-white font-semibold hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  onClick={() => setShowPlayer(false)}
                >
                  Play/Pause (Placeholder)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TitleDetail;
