import { Movie } from "../page";

export default function MovieCard({ movie }: { movie: Movie }) {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : "/no-poster.png";

  return (
    <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
      <img
        src={posterUrl}
        alt={movie.title}
        className="w-full h-[350] object-cover"
      />

      <div className="p-3">
        <h2 className="font-semibold text-lg mb-1">
          {movie.title}
        </h2>

        <p className="text-sm text-gray-500 mb-2">
          {movie.release_date?.slice(0, 4)} • ⭐ {movie.vote_average.toFixed(1)}
        </p>

        <p className="text-sm text-gray-700 line-clamp-3">
          {movie.overview}
        </p>
      </div>
    </div>
  );
}
