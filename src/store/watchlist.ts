import { create } from "zustand";

interface WatchlistState {
  watchlist: string[];
  addToWatchlist: (id: string) => void;
  removeFromWatchlist: (id: string) => void;
}

export const useWatchlistStore = create<WatchlistState>((set) => ({
  watchlist: [],
  addToWatchlist: (id) => set((state) => ({
    watchlist: state.watchlist.includes(id)
      ? state.watchlist
      : [...state.watchlist, id]
  })),
  removeFromWatchlist: (id) => set((state) => ({
    watchlist: state.watchlist.filter((item) => item !== id)
  }))
}));
