import type { CriticReview } from "./types";

export function formatRuntime(runtime: number) {
  const hours = Math.floor(runtime / 60);
  const mins = runtime - hours * 60;

  if (hours == 0) {
    return mins + "m";
  }

  if (mins == 0) {
    return hours + "h";
  }

  return hours + "h" + mins + "m";
}

export function averageRating(reviews?: CriticReview[]) {
  const published = reviews?.filter((r) => r.isPublished) ?? [];

  if (published.length == 0) return null;

  const total = published.reduce((sum, r) => sum + r.rating, 0);

  return total / published.length;
}

const dateFormatter = new Intl.DateTimeFormat("en-CA", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(value: string | null | undefined): string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return "Unknown date";
  }

  const date = new Date(value);

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== value
  ) {
    return "Unknown date";
  }

  return dateFormatter.format(date);
}
