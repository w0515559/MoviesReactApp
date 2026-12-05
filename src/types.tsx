export interface CriticReview {
  id: number;
  movieId: number;
  description: string;
  rating: number;
  isPublished: boolean;
  createdBy: string;
  createdDate: string;
  user: User;
}

export interface AudienceRating {
  id: number;
  title: string;
}

export interface Genre {
  id: number;
  title: string;
}

export interface User {
  userId: string;
  name: string;
}

export interface Review {
  id: number;
  movieId: number;
  description: string;
  rating: number;
  isPublished: boolean;
  createdBy: string;
  createdDate: string;
  user: User;
}

export interface Movie {
  id: number;
  genreId: number;
  genre: Genre;
  audienceRatingId: number;
  audienceRating: AudienceRating;
  title: string;
  synopsis: string;
  releaseDate: string;
  runtime: number;
  imageUrl: string;
  reviews?: CriticReview[];
}
