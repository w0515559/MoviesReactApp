import { useParams } from "react-router";
import { useState, useEffect } from "react";
import type { Movie } from "../types";
import { Spinner } from "flowbite-react";
import ReviewCard from "./ReviewCard";

export default function MovieDetails() {
  // movie id from React Router
  const id = useParams().id;

  const [movie, setMovie] = useState<Movie | null>(null);
  const apiUrl =
    "https://nscc-w0515559-moviesapi-c2axc0f7cabtcagr.mexicocentral-01.azurewebsites.net/api/movies/";

  useEffect(() => {
    fetch(`${apiUrl}${id}`)
      .then((response) => response.json())
      .then((data: Movie) => setMovie(data));
  }, [id]);

  if (!movie)
    return (
      <div className="flex row-auto justify-self-center gap-5 text-4xl pt-10 pb-10 bg-center">
        <Spinner color="info" aria-label="blue spinner" />
        <p>Loading... API is probably sleeping</p>
      </div>
    );

  return (
    <div className="flex flex-col gap-4 p-4">
      <h1 className="text-2xl">{movie.title}</h1>

      {/* I use a code formatter in VS Code and sometimes it does some odd things */}
      <p>
        MovieID: {movie.id} Rating: {movie.audienceRating.title} Genre:{" "}
        {movie.genre.title}
      </p>

      <p>{movie.synopsis}</p>

      <h3 className="text-xl font-bold">Reviews</h3>
      {movie.reviews?.length ? (
        movie.reviews
          .filter((r) => r.isPublished)
          .map((r) => <ReviewCard key={r.id} review={r} />)
      ) : (
        <p>No reviews yet.</p>
      )}
    </div>
  );
}
