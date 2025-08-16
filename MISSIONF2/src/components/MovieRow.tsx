
import type { Movie } from "../type";

export function MovieRow({
  movie,
  onEdit,
  onDelete,
}: {
  movie: Movie;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="rowCard">
      <div className="info">
        <div className="title">{movie.title}</div>
        <div className="sub">
          {movie.genre} • {movie.year} • ⭐ {movie.rating}
        </div>
        <div className="chips">
          {movie.categories.map((c) => (
            <span key={c} className={`chip ${c}`}>
              {label(c)}
            </span>
          ))}
        </div>
      </div>
      <div className="rowActions">
        <button className="btn" onClick={onEdit}>
          Edit
        </button>
        <button className="btn danger" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

function label(c: string) {
  switch (c) {
    case "trending":
      return "Trending";
    case "bestSelling":
      return "Terlaris";
    case "newReleases":
      return "Terbaru";
    case "topRated":
      return "Top Rated";
    default:
      return c;
  }
}
