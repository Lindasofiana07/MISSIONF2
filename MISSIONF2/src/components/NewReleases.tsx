import type { Movie } from "../type";
import  { MovieList } from "./MovieList";

export function NewReleases({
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
      title="Film Terbaru"
      movies={movies}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
}
