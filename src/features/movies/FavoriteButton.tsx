import {memo, type FC} from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleFavorite } from "@/store/slices/movies.slice";

interface FavoriteButtonProps {
  movieName: string;
}

const FavoriteButton: FC<FavoriteButtonProps> = ({ movieName }) => {
  const dispatch = useAppDispatch()
  const favoriteMovies = useAppSelector((state) => state.movies.favoriteMovies)
  const isFavorite = favoriteMovies.includes(movieName)

  const handleToggle = () => {
    dispatch(toggleFavorite(movieName))
  }

  return (
      <button
        className='btn'
        onClick={handleToggle}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        { isFavorite ? '❤️' : '🩶' }
      </button>
  )
}

export default memo(FavoriteButton);

