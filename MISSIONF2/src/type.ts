export type Category = "trending" | "bestSelling" | "newReleases" | "topRated";

export interface Movie {
  id: string;
  title: string;
  genre: string;
  year: number;
  rating: number; // 0 - 10
  sales?: number; // optional box office millions
  categories: Category[]; // choose many
}