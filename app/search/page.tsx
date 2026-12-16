import Header from "@/components/Header";
import Thumbnail from "@/components/Thumbnail";
import Modal from "@/components/Modal";
import { Movie } from "@/typings";
import requests from "@/utils/requests";

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
  }>;
}

export default async function SearchPage({
  searchParams,
}: SearchPageProps) {
  const { q } = await searchParams;
  const query = q?.trim() || "";

  let movies: Movie[] = [];
  let hasError = false;

  if (query) {
    try {
      const response = await fetch(
        requests.fetchSearch(query),
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error("Search request failed");
      }

      const data = await response.json();

      movies = (data.results || []).filter(
        (movie: Movie & { media_type?: string }) =>
          (movie.media_type === "movie" ||
            movie.media_type === "tv") &&
          (movie.backdrop_path || movie.poster_path)
      );
    } catch (error) {
      console.error("Search error:", error);
      hasError = true;
    }
  }

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Header />

      <main className="px-4 pb-16 pt-28 md:px-10">
        {!query ? (
          <p className="text-center text-gray-400">
            Search for your favorite movies and TV shows.
          </p>
        ) : hasError ? (
          <p className="text-center text-gray-400">
            Unable to load search results. Please try again.
          </p>
        ) : movies.length > 0 ? (
          <>
            <h1 className="mb-8 text-xl font-semibold">
              Search results for &quot;{query}&quot;
            </h1>

            <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4 md:grid-cols-[repeat(auto-fill,minmax(260px,1fr))]">
              {movies.map((movie) => (
                <Thumbnail
                  key={`${movie.id}-${movie.title || movie.name}`}
                  movie={movie}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="mt-20 text-center">
            <h2 className="text-xl font-semibold">
              No results found
            </h2>

            <p className="mt-3 text-gray-400">
              Try searching for a different title.
            </p>
          </div>
        )}
      </main>

      <Modal />
    </div>
  );
}