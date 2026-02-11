import MovieCard from "@/features/movies/MovieCard";
import {MOVIES} from "@/features/movies/movies.data";
import {useMemo, useState} from "react";
import {useDebounce} from "@/hooks";
import {useTheme} from "@/features/theme";
import {ASSETS, SEARCH_DEBOUNCE_DELAY} from "@/shared/constants";

function HomePage() {
  const {theme, toggleTheme} = useTheme()
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, SEARCH_DEBOUNCE_DELAY);

  const filteredMovies = useMemo(() => {
    return MOVIES.filter(movie =>
      movie.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [debouncedSearch]);

  return (
      <div>
        <header className='mb-10 flex items-center justify-between'>
          <img
            src={ASSETS.LOGO}
            alt="Netflix"
            className='h-15 rounded-lg w-auto'
          />

          <div className='flex gap-5'>
            <input
                type="search"
                placeholder="Search movies..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className='border border-bg-background px-2 py-1 rounded outline-0 placeholder-foreground'
                aria-label='Search movies'
            />
            <button
                onClick={toggleTheme}
                className='rounded-sm text-sm px-3 py-1 border hover:bg-foreground hover:text-background transition border-bg-background'
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? 'Light ☀️' : 'Dark 🌛'}
            </button>
          </div>
        </header>

        <main className="flex gap-6">
          {filteredMovies.length ? (
              filteredMovies.map(movie => (
                <MovieCard
                    key={movie.trailerYoutubeId}
                    {...movie}
                />
            ))
          ): (
              <p className='text-center w-full text-gray-400'>No movies found.</p>
          )}
        </main>
      </div>
  )
}

export default HomePage

