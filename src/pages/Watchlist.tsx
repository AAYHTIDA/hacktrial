import React from "react";
import sampleTitles from "../data/sampleTitles.json";
import { useWatchlistStore } from "../store/watchlist";
import TitleCard from "../components/TitleCard";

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

const Watchlist: React.FC = () => {
  const { watchlist, removeFromWatchlist } = useWatchlistStore();
  const titles = (sampleTitles as Title[]).filter((t) => watchlist.includes(t.id));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">My Watchlist</h2>
      {titles.length === 0 ? (
        <div className="text-neutral-400">Your watchlist is empty.</div>
      ) : (
        <div
          className="grid gap-6"
          style={{
            gridTemplateColumns:
              "repeat(auto-fit, minmax(180px, 1fr))"
          }}
        >
          {titles.map((title) => (
            <TitleCard
              key={title.id}
              id={title.id}
              title={title.title}
              posterUrl={title.posterUrl}
              rating={title.rating}
              onPlay={() => {}}
              onAddToWatchlist={() => removeFromWatchlist(title.id)}
              inWatchlist={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
