import  { type FC, memo, useCallback, useState } from "react";
import type { IMovie } from "@/types.ts";
import { Modal } from "@/components/ui/Modal.tsx";
import FavoriteButton from "./FavoriteButton.tsx";
import { Link } from 'react-router-dom';

const MovieCard: FC<IMovie> = (movie) => {
  const [isOpenTrailer, setIsOpenTrailer] = useState(false)
  const openTrailer = useCallback(() => {
    setIsOpenTrailer(true)
  }, [])

    return (
        <div
            className='relative w-50 rounded-2xl overflow-hidden bg-neutral-900 shadow-lg
        hover:scale-105 transition-transform will-change-transform duration-300'>

          {isOpenTrailer && <Modal onClose={() => {
            setIsOpenTrailer(false)
          }}>
            <iframe
              width="560"
              height="315"
              src={`https://www.youtube.com/embed/${movie.trailerYoutubeId}?;controls=1`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </Modal>}

            <img src={movie.image} alt={movie.name} className='w-full h-auto object-cover'/>

            {/*Кнопка избранного*/}
            <div className='absolute top-2 right-2 z-10 flex gap-2'>
              <FavoriteButton />
              <button onClick={openTrailer} className='btn'>
                🎬
              </button>
              {/*Вынести в конфиги, константы*/}
              <Link to={`/movie/${movie.trailerYoutubeId}`} className='btn'>🔗</Link>
            </div>

            {/*Градиент и рейтинг*/}
            <div className='absolute bottom-0 left-0 w-full bg-linear-to-t from-black/80
            to-transparent p-2 text-sm text-white font-semibold'>
              IMDb: {movie.rating}
            </div>
        </div>
    );
};

export default memo(MovieCard);