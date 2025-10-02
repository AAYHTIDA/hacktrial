import React, { useState } from "react";
import Carousel from "../components/Carousel";
import TitleCard from "../components/TitleCard";
import sampleTitles from "../data/sampleTitles.json";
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

const uniqueGenres = Array.from(
  new Set((sampleTitles as Title[]).flatMap((t) => t.genres))
);
const uniqueYears = Array.from(
  new Set((sampleTitles as Title[]).map((t) => t.year))
).sort((a, b) => b - a);
const uniqueRatings = [9, 8, 7, 6];

const ITEMS_PER_PAGE = 12;

const Home: React.FC = () => {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState<number | "">("");
  const [rating, setRating] = useState<number | "">("");
  const [page, setPage] = useState(1);
  const [showPlayer, setShowPlayer] = useState(false);
  const [playerTitle, setPlayerTitle] = useState<Title | null>(null);
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlistStore();

  // Carousel logic: top 4 rated
  const featured = [...(sampleTitles as Title[])]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  let filtered = (sampleTitles as Title[]).filter((t) => {
    return (
      (!search || t.title.toLowerCase().includes(search.toLowerCase())) &&
      (!genre || t.genres.includes(genre)) &&
      (!year || t.year === year) &&
      (!rating || t.rating >= rating)
    );
  });

  const pagedTitles = filtered.slice(0, page * ITEMS_PER_PAGE);
  const hasMore = pagedTitles.length < filtered.length;

  const handlePlay = (id: string) => {
    const t = (sampleTitles as Title[]).find((title) => title.id === id);
    if (t) {
      setPlayerTitle(t);
      setShowPlayer(true);
    }
  };

  const handleAddToWatchlist = (id: string) => {
    if (watchlist.includes(id)) {
      removeFromWatchlist(id);
    } else {
      addToWatchlist(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Carousel
        images={featured.map((f) => f.posterUrl)}
        titles={featured.map((f) => f.title)}
        onPlay={(idx) => handlePlay(featured[idx].id)}
      />
      <form className="flex flex-wrap gap-4 mb-6 items-center" onSubmit={(e: React.FormEvent<HTMLFormElement>) => e.preventDefault()}>
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setSearch(e.target.value); setPage(1); }}
          className="px-3 py-2 rounded bg-neutral-800 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          aria-label="Search by title"
        />
        <select
          value={genre}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => { setGenre(e.target.value); setPage(1); }}
          className="px-3 py-2 rounded bg-neutral-800 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          aria-label="Filter by genre"
        >
          <option value="">All Genres</option>
          {uniqueGenres.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <select
          value={year}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => { setYear(e.target.value ? Number(e.target.value) : ""); setPage(1); }}
          className="px-3 py-2 rounded bg-neutral-800 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          aria-label="Filter by year"
        >
          <option value="">All Years</option>
          {uniqueYears.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
        <select
          value={rating}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => { setRating(e.target.value ? Number(e.target.value) : ""); setPage(1); }}
          className="px-3 py-2 rounded bg-neutral-800 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          aria-label="Filter by rating"
        >
          <option value="">All Ratings</option>
          {uniqueRatings.map((r) => (
            <option key={r} value={r}>{r}+</option>
          ))}
        </select>
      </form>
      <div
        className="grid gap-6"
        style={{
          gridTemplateColumns:
            "repeat(auto-fit, minmax(180px, 1fr))"
        }}
      >
        {pagedTitles.map((title) => (
          <TitleCard
            key={title.id}
            id={title.id}
            title={title.title}
            posterUrl={title.posterUrl}
            rating={title.rating}
            onPlay={handlePlay}
            onAddToWatchlist={handleAddToWatchlist}
            inWatchlist={watchlist.includes(title.id)}
          />
        ))}
      </div>
      {hasMore && (
        <div className="flex justify-center mt-8">
          <button
            className="px-6 py-2 bg-neutral-700 rounded-lg text-white hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            onClick={() => setPage((p: number) => p + 1)}
          >
            Load More
          </button>
        </div>
      )}
      {/* Player Modal Placeholder */}
      {showPlayer && playerTitle && (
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
              <img src={playerTitle.posterUrl} alt={playerTitle.title} className="w-48 h-72 object-cover rounded mb-4" />
              <h3 className="text-xl font-bold mb-2">{playerTitle.title}</h3>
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

export default Home;
