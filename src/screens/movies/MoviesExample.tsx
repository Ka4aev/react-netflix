import { type FC } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setSearchQuery, clearFavorites } from '@/store/slices/movies.slice';
import MovieCard from '@/features/movies/MovieCard';

/**
 * Example component demonstrating Redux integration
 * Shows how to read state and dispatch actions
 */
const MoviesExample: FC = () => {
  const dispatch = useAppDispatch();

  // Reading state from Redux store
  const movies = useAppSelector((state) => state.movies.filteredMovies);
  const favoriteMovies = useAppSelector((state) => state.movies.favoriteMovies);
  const searchQuery = useAppSelector((state) => state.movies.searchQuery);

  // Handler to update search query
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
  };

  // Handler to clear all favorites
  const handleClearFavorites = () => {
    dispatch(clearFavorites());
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Search Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Movies Library</h1>

        <div className="flex gap-4 items-center">
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search movies..."
            className="flex-1 px-4 py-2 rounded-lg bg-neutral-800 text-white border border-neutral-700 focus:border-red-600 focus:outline-none"
          />

          {favoriteMovies.length > 0 && (
            <button
              onClick={handleClearFavorites}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
            >
              Clear Favorites ({favoriteMovies.length})
            </button>
          )}
        </div>
      </div>

      {/* Stats Section */}
      <div className="mb-6 flex gap-4 text-sm">
        <div className="bg-neutral-800 px-4 py-2 rounded-lg">
          <span className="text-gray-400">Total Movies: </span>
          <span className="text-white font-semibold">{movies.length}</span>
        </div>
        <div className="bg-neutral-800 px-4 py-2 rounded-lg">
          <span className="text-gray-400">Favorites: </span>
          <span className="text-red-500 font-semibold">{favoriteMovies.length}</span>
        </div>
        {searchQuery && (
          <div className="bg-neutral-800 px-4 py-2 rounded-lg">
            <span className="text-gray-400">Searching for: </span>
            <span className="text-white font-semibold">"{searchQuery}"</span>
          </div>
        )}
      </div>

      {/* Movies Grid */}
      {movies.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.trailerYoutubeId} {...movie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">
            {searchQuery ? `No movies found for "${searchQuery}"` : 'No movies available'}
          </p>
        </div>
      )}

      {/* Favorites Section */}
      {favoriteMovies.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Your Favorites</h2>
          <div className="flex flex-wrap gap-2">
            {favoriteMovies.map((movieName) => (
              <span
                key={movieName}
                className="px-3 py-1 bg-red-600 text-white rounded-full text-sm"
              >
                {movieName} ❤️
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MoviesExample;

