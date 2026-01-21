import {memo, useState} from "react";

const FavoriteButton = () => {
  const [isFavorite, setIsFavorite] = useState(false)


  return <button className='btn' onClick={()=> setIsFavorite(!isFavorite)}>
    { isFavorite ? '❤️' : '🩶' }
  </button>
}

export default memo(FavoriteButton);