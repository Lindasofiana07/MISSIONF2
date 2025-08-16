
import type { Movie } from "../type";
import { MovieList } from "./MovieList";

type BestSellingProps = {
  movies: Movie[];
  onEdit: (Movie: Movie) => void;
  onDelete: (id: number) => void;
};

export function BestSelling({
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
      title="Film Terlaris"
      movies={movies}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
}
