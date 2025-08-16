
import type { Movie } from "../type";
import  { MovieRow } from "./MovieRow";

export function MovieList({
  title,
  movies,
  onEdit,
  onDelete,
}: {
  title: string;
  movies: Movie[];
  onEdit: (m: Movie) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <section>
      <h2 className="sectionTitle">{title}</h2>
      <div className="list">
        {movies.map((m) => (
          <MovieRow
            key={m.id}
            movie={m}
            onEdit={() => onEdit(m)}
            onDelete={() => onDelete(m.id)}
          />
        ))}
        {movies.length === 0 && <p className="muted">Belum ada data.</p>}
      </div>
    </section>
  );
}
