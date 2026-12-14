import { useState, useEffect } from "react";
import type { Movie } from "../types";
import MovieCard from "./moviecard";
import { Spinner } from "flowbite-react";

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
      <div className="flex row-auto justify-self-center gap-5 text-4xl pt-10 pb-10 bg-center">
        <Spinner color="info" aria-label="Purple spinner" />
        <p>Loading... API is probably sleeping</p>
      </div>
    );
  else
    return (
      <div className="grid grid-cols-[repeat(auto-fit,min(100%,32rem))] justify-center gap-4 p-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    );
}
