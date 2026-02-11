import {useParams} from "react-router-dom";
import {lazy, Suspense, useMemo} from "react";
import {MOVIES} from "@/features/movies/movies.data";

const LazyMovieComments = lazy(()=> import("./MovieComments"))

export const MovieDetails = () => {
  const { id } = useParams();
  const movie = useMemo(() => {
    return MOVIES.find(movie => movie.trailerYoutubeId === id)
  }, [id])

  if (!movie) return <p className='text-center mt-10 text-gray-400'>Фильм не найдет :(</p>

  return (
      <div>
        <div className='flex flex-col md:flex-row gap-10 items-start'>
          <img
              src={movie.image}
              alt={movie.name}
              className='w-2/3 md:w-1/3 rounded-xl shadow-lg object-cover'
          />
          <div className='flex-1 space-y-4'>
            <h1 className='text-4xl font-bold'>{movie.name}</h1>
            <p className='text-sm text-gray-400'>IMDb: {movie.rating}</p>
            <p className='text-gray-300 text-sm'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>

            <Suspense fallback={<div>Loading...</div>}>
              <LazyMovieComments />
            </Suspense>
          </div>
        </div>
      </div>
  )
}