import React, { useState } from "react";
import type { Category, Movie } from "../type";

interface Props {
  initial?: Movie;
  onSubmit: (movie: Movie | Omit<Movie, "id">) => void;
  onCancel: () => void;
}

const categoryOptions: { key: Category; label: string }[] = [
  { key: "trending", label: "Trending" },
  { key: "bestSelling", label: "Terlaris" },
  { key: "newReleases", label: "Terbaru" },
  { key: "topRated", label: "Rating Tertinggi" },
];

export function MovieForm({ initial, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [genre, setGenre] = useState(initial?.genre ?? "");
  const [year, setYear] = useState<number>(
    initial?.year ?? new Date().getFullYear()
  );
  const [rating, setRating] = useState<number>(initial?.rating ?? 7.0);
  const [sales, setSales] = useState<number>(initial?.sales ?? 0);
  const [categories, setCategories] = useState<Category[]>(
    initial?.categories ?? []
  );

  const reset = () => {
    setTitle("");
    setGenre("");
    setYear(new Date().getFullYear());
    setRating(7);
    setSales(0);
    setCategories([]);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { title, genre, year, rating, sales, categories };
    if (initial) onSubmit({ id: initial.id, ...payload });
    else onSubmit(payload);
    if (!initial) reset();
  };

  const toggleCategory = (c: Category) => {
    setCategories((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
  };

  return (
    <form className="card" onSubmit={submit}>
      <h2>{initial ? "Edit Film" : "Tambah Film"}</h2>

      <label>
        Judul Film
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Misal: Interstellar"
          required
        />
      </label>

      <label>
        Genre
        <input
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          placeholder="Sci‑Fi"
          required
        />
      </label>

      <div className="row">
        <label>
          Tahun
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            min={1900}
            max={2100}
            required
          />
        </label>
        <label>
          Rating (0-10)
          <input
            type="number"
            step="0.1"
            min={0}
            max={10}
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            required
          />
        </label>
        <label>
          Sales (juta $)
          <input
            type="number"
            min={0}
            value={sales}
            onChange={(e) => setSales(Number(e.target.value))}
          />
        </label>
      </div>

      <fieldset className="checkboxes">
        <legend>Kategori</legend>
        {categoryOptions.map((opt) => (
          <label key={opt.key} className="check">
            <input
              type="checkbox"
              checked={categories.includes(opt.key)}
              onChange={() => toggleCategory(opt.key)}
            />
            {opt.label}
          </label>
        ))}
      </fieldset>

      <div className="actions">
        <button type="submit" className="btn primary">
          {initial ? "Simpan" : "Add"}
        </button>
        {initial && (
          <button type="button" className="btn" onClick={onCancel}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
