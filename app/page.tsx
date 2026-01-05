"use client";

import { useState } from "react";
import MovieCard from "@/app/components/MovieCard";

export type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
};

export default function MovieSearch() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  const searchMovies = async () => {
    if (!query.trim()) return;

    setLoading(true);

    const res = await fetch(`/api/search?query=${query}`);
    const data = await res.json();

    setMovies(data.results || []);
    setLoading(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Search Movies</h1>

      <div className="flex gap-2 mb-6">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a movie..."
          className="border px-3 py-2 w-64"
        />
        <button
          onClick={searchMovies}
          className="bg-red-500 text-white px-4 py-2"
        >
          Search
        </button>
      </div>

      {loading && <p>Searching…</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
