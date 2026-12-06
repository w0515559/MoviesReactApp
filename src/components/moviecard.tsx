import { Card } from "flowbite-react";
import { Link } from "react-router";
import type { Movie } from "../types";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <Card className="max-w-sm" horizontal>
      <div className="flex gap-4">
        <img
          className="h-50 w-auto shrink-0 rounded"
          src={movie.imageUrl}
          alt={movie.title}
        />
        <div className="flex flex-col gap-2">
          <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {movie.title}
          </h5>
          <p className="text-gray-700 dark:text-gray-400">{movie.synopsis}</p>
          <div className="flex row-auto">
            <p className="text-sm text-gray-500">
              {movie.genre?.title} · {movie.audienceRating?.title} ·{" "}
              {movie.runtime} min
            </p>
            <Link
              to={`/Movie/${movie.id}`}
              className="text-primary-600 hover:underline pl-15"
            >
              View details
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
