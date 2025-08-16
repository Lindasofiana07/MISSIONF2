
import type { Movie } from "../type";
import { MovieList } from "./MovieList";

export function TopRated({
  movies,
  onEdit,
  onDelete,
}: {
  movies: Movie[];
  onEdit: (m: Movie) => void;
  onDelete: (id: string) => void;
}) {
  // sort by rating desc for display
  const sorted = [...movies].sort((a, b) => b.rating - a.rating);
  return (
    <MovieList
      title="Rating Tertinggi"
      movies={sorted}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
}
