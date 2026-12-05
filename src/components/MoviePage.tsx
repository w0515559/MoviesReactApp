import { useParams } from "react-router";
import { useState, useEffect } from "react";
import type { Movie } from "../types";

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

  if (!movie) return <p>Loading...</p>;

  return (
    <p>
      {movie.title}: Rating: {movie.audienceRating.title}, Genre:{" "}
      {movie.genre.title}
    </p>
  );
}
