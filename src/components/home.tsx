import { useState, useEffect } from "react";
import type { Movie } from "../types";
import { Link } from "react-router";
import MovieCard from "./moviecard";

export default function Home() {
  const [movies, setMovies] = useState<Movie[] | null>(null);
  const apiUrl =
    "https://nscc-w0515559-moviesapi-c2axc0f7cabtcagr.mexicocentral-01.azurewebsites.net/api/movies/";

  useEffect(() => {
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data: Movie[]) => setMovies(data));
  }, []);

  if (!movies)
    return (
      <div className="text-4xl pt-10 pb-10 bg-center">
        <p>Loading... API is probably sleeping</p>
      </div>
    );
  else
    return (
      <div className="flex flex-col gap-4 p-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    );
}
