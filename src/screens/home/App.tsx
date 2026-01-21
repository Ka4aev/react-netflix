import MovieCard from "./MovieCard.tsx";
import {MOVIES} from "./movies.data.ts";
import {useMemo, useState} from "react";
import {useDebounce, useTheme} from "@/hooks";

function App() {
  const {theme, toggleTheme} = useTheme()
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 400);
  const movies = useMemo(() => {
    return MOVIES.filter(movie => movie.name.toLowerCase().includes(debouncedSearch.toLowerCase()));
  }, [debouncedSearch]);

  return (
      <div>
        <header className='mb-10 flex items-center justify-between'>
          <img src="/netflix.jpg" alt="Netflix" className='h-15 rounded-lg w-auto'/>

          <div className='flex gap-5'>
            <input
                type="search"
                placeholder="Search..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className='border border-bg-background  px-2 py-1 rounded outline-0 placeholder-foreground '
            />
            <button
                onClick={toggleTheme}
                className='rounded-sm text-sm px-3 py-1 border!
                hover:bg-foreground hover:text-background transition border-bg-background'
            >
              {theme === 'dark' ? 'Light ☀️' : 'Dark 🌛'}
            </button>
          </div>

        </header>
        <main className="flex gap-6">
          {movies.length ? (
              movies.map(movie => (
                <MovieCard
                    key={movie.name}
                    {...movie}
                />
            ))
          ): (
              <p>No movies found.</p>
          )}
        </main>
      </div>
  )
}

export default App
