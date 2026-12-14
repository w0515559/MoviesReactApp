import type { Movie } from "../types";
import { formatRuntime, averageRating } from "../utils";
import { Card, Rating, RatingStar } from "flowbite-react";
import ReviewCard from "./ReviewCard";
import { formatDate } from "../utils";

interface DetailCardProps {
  movie: Movie;
}

export default function DetailCard({ movie }: DetailCardProps) {
  const avg = averageRating(movie.reviews);

  console.log(movie.title);
  console.log(movie.reviews);

  const publishedReviews = movie.reviews?.filter((r) => r.isPublished) ?? [];

  return (
    <div className="flex max-w-full row-auto justify-center p-8  ">
      <Card className="w-full max-w-[50%]">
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

            <div className="flex w-max text-sm text-gray-500">
              {avg == null ? (
                "No Ratings"
              ) : (
                <Rating>
                  <RatingStar filled={avg >= 1} />
                  <RatingStar filled={avg >= 2} />
                  <RatingStar filled={avg >= 3} />
                  <RatingStar filled={avg >= 4} />
                  <RatingStar filled={avg >= 5} />
                  <p className="flex w-20 ml-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                    {avg} out of 5
                  </p>
                </Rating>
              )}
            </div>
            <p className="text-gray-700 dark:text-gray-400">{movie.synopsis}</p>
            <div className="flex col-auto w-full items-center text-sm text-gray-500 gap-2">
              <p className="text-sm text-gray-500">
                {formatDate(movie.releaseDate)}
              </p>
              <p> - </p>
              <p className="text-sm text-gray-500">{movie.genre?.title}</p>
              <p> - </p>
              <p className="text-sm text-gray-500">
                {movie.audienceRating?.title}
              </p>
              <p> - </p>
              <p className="text-sm text-gray-500">
                {formatRuntime(movie.runtime)}
              </p>
            </div>
          </div>
        </div>

        {publishedReviews.length ? (
          <div className="min-w-0 px-4">
            <div
              role="region"
              aria-label="Movie reviews"
              tabIndex={0}
              className="reviews-scroll grid min-w-0 grid-flow-col auto-cols-[85%] gap-4 overflow-x-auto px-0.5 py-2 sm:auto-cols-[calc((100%-1rem)/2)] lg:auto-cols-[calc((100%-2rem)/3)]"
            >
              {publishedReviews.map((r) => (
                <ReviewCard key={r.id} review={r} />
              ))}
            </div>
          </div>
        ) : (
          <p className="p-4">No reviews yet.</p>
        )}
      </Card>
    </div>
  );
}
