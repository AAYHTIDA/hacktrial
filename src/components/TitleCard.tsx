import React from "react";
import { Link } from "react-router-dom";

export interface TitleCardProps {
  id: string;
  title: string;
  posterUrl: string;
  rating: number;
  onPlay: (id: string) => void;
  onAddToWatchlist: (id: string) => void;
  inWatchlist: boolean;
}

const TitleCard: React.FC<TitleCardProps> = ({
  id,
  title,
  posterUrl,
  rating,
  onPlay,
  onAddToWatchlist,
  inWatchlist
}) => {
  return (
    <div className="relative group rounded-lg overflow-hidden shadow-lg bg-neutral-800">
      <Link to={`/title/${id}`}
        tabIndex={-1}
        aria-label={title}
      >
        <img
          src={posterUrl}
          alt={title}
          className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-105 group-focus-within:scale-105"
        />
      </Link>
      <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 flex flex-col justify-center items-center transition-opacity duration-300">
        <button
          className="mb-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          onClick={() => onPlay(id)}
          tabIndex={0}
          aria-label={`Play ${title}`}
        >
          Play
        </button>
        <button
          className={`px-4 py-2 rounded ${inWatchlist ? 'bg-green-600' : 'bg-neutral-700'} text-white hover:bg-green-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white`}
          onClick={() => onAddToWatchlist(id)}
          tabIndex={0}
          aria-label={inWatchlist ? `Remove ${title} from Watchlist` : `Add ${title} to Watchlist`}
        >
          {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
        </button>
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-transparent to-transparent px-2 py-2">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-base truncate" title={title}>{title}</span>
          <span className="bg-neutral-900 bg-opacity-80 rounded px-2 py-0.5 text-xs font-bold text-yellow-400">{rating}</span>
        </div>
      </div>
    </div>
  );
};

export default TitleCard;
