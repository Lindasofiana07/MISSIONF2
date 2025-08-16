
import type { Movie } from "../type";
import { MovieList } from "./MovieList";

export function Trending({
  movies,
  onEdit,
  onDelete,
}: {
  movies: Movie[];
  onEdit: (m: Movie) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <MovieList
      title="Film Trending"
      movies={movies}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
}
