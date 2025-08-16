import React, { useEffect, useMemo, useState } from "react";
import type { Movie, Category } from "./type";
import seed from "./data/movies.json";
import { MovieForm } from "./components/MovieForm";
import { MovieList } from "./components/MovieList";
import { Trending } from "./components/Trending";
import { BestSelling } from "./components/BestSelling";
import { NewReleases } from "./components/NewReleases";
import { TopRated } from "./components/TopRated";

const STORAGE_KEY = "movie-crud:data";

type Tab = "all" | "trending" | "bestSelling" | "newReleases" | "topRated";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [editing, setEditing] = useState<Movie | null>(null);
  const [tab, setTab] = useState<Tab>("all");

  // Load from localStorage or seed JSON once
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      setMovies(JSON.parse(raw));
    } else {
      setMovies(seed as Movie[]);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    }
  }, []);

  // persist
  useEffect(() => {
    if (movies.length)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
  }, [movies]);

  const addMovie = (m: Omit<Movie, "id">) => {
    const id = crypto.randomUUID();
    setMovies((prev) => [{ id, ...m }, ...prev]);
  };

  const updateMovie = (m: Movie) => {
    setMovies((prev) => prev.map((x) => (x.id === m.id ? m : x)));
    setEditing(null);
  };

  const deleteMovie = (id: string) => {
    setMovies((prev) => prev.filter((x) => x.id !== id));
  };

  const filtered = useMemo(() => {
    if (tab === "all") return movies;
    return movies.filter((m) => m.categories.includes(tab as Category));
  }, [movies, tab]);

  return (
    <div className="container">
      <header className="header">
        <h1>Movie CRUD</h1>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <nav className="tabs">
            {(
              [
                "all",
                "trending",
                "bestSelling",
                "newReleases",
                "topRated",
              ] as Tab[]
            ).map((t) => (
              <button
                key={t}
                className={t === tab ? "tab active" : "tab"}
                onClick={() => setTab(t)}
              >
                {label(t)}
              </button>
            ))}
          </nav>

          <section className="formWrap">
            <MovieForm
              key={editing?.id || "create"}
              initial={editing || undefined}
              onCancel={() => setEditing(null)}
              onSubmit={(payload) => {
                if (editing) updateMovie({ ...payload, id: editing.id });
                else addMovie(payload as Omit<Movie, "id">);
              }}
            />
          </section>
        </aside>

        <main className="content">
          {tab === "trending" && (
            <Trending
              movies={filtered}
              onEdit={setEditing}
              onDelete={deleteMovie}
            />
          )}
          {tab === "bestSelling" && (
            <BestSelling
              movies={filtered}
              onEdit={setEditing}
              onDelete={deleteMovie}
            />
          )}
          {tab === "newReleases" && (
            <NewReleases
              movies={filtered}
              onEdit={setEditing}
              onDelete={deleteMovie}
            />
          )}
          {tab === "topRated" && (
            <TopRated
              movies={filtered}
              onEdit={setEditing}
              onDelete={deleteMovie}
            />
          )}
          {tab === "all" && (
            <MovieList
              title="Semua Film"
              movies={filtered}
              onEdit={setEditing}
              onDelete={deleteMovie}
            />
          )}
        </main>
      </div>
    </div>
  );
}

function label(t: Tab) {
  switch (t) {
    case "all":
      return "Semua Film";
    case "trending":
      return "Film Trending";
    case "bestSelling":
      return "Film Terlaris";
    case "newReleases":
      return "Film Terbaru";
    case "topRated":
      return "Rating Tertinggi";
  }
}
