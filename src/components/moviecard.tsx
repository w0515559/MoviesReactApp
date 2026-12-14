import { Card } from "flowbite-react";
import { Link } from "react-router";
import type { Movie } from "../types";
import { formatRuntime, averageRating } from "../utils";
import { Rating, RatingStar } from "flowbite-react";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const avg = averageRating(movie.reviews);

  console.log(movie.title);
  console.log(movie.reviews);

  return (
    <Card className="max-w-sm hover:outline outline-cyan-300" horizontal>
      <Link to={`/Movie/${movie.id}`}>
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
            <p className="text-gray-700 dark:text-gray-400 line-clamp-6">
              {movie.synopsis}
            </p>
            <div className="flex w-full items-center justify-between gap-4">
              <p className="text-sm text-gray-500">
                {movie.genre?.title} · {movie.audienceRating?.title} ·{" "}
                {formatRuntime(movie.runtime)}
              </p>

              <div className="flex text-sm text-gray-500 pr-2">
                {avg == null ? (
                  "No Ratings"
                ) : (
                  <Rating>
                    <RatingStar filled={avg >= 1} />
                    <RatingStar filled={avg >= 2} />
                    <RatingStar filled={avg >= 3} />
                    <RatingStar filled={avg >= 4} />
                    <RatingStar filled={avg >= 5} />
                  </Rating>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </Card>
  );
}
