import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { IMovie } from '@/shared/types';
import { MOVIES } from '@/features/movies/movies.data';

interface MoviesState {
  movies: IMovie[];
  favoriteMovies: string[]; // Array of movie names
  searchQuery: string;
  filteredMovies: IMovie[];
}

const initialState: MoviesState = {
  movies: MOVIES,
  favoriteMovies: [],
  searchQuery: '',
  filteredMovies: MOVIES,
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const movieName = action.payload;
      const index = state.favoriteMovies.indexOf(movieName);

      if (index > -1) {
        state.favoriteMovies.splice(index, 1);
      } else {
        state.favoriteMovies.push(movieName);
      }
    },

    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;

      // Filter movies based on search query
      if (action.payload.trim() === '') {
        state.filteredMovies = state.movies;
      } else {
        state.filteredMovies = state.movies.filter((movie) =>
          movie.name.toLowerCase().includes(action.payload.toLowerCase())
        );
      }
    },

    addMovie: (state, action: PayloadAction<IMovie>) => {
      state.movies.push(action.payload);

      // Update filtered movies if search is active
      if (state.searchQuery.trim() === '') {
        state.filteredMovies = state.movies;
      } else {
        state.filteredMovies = state.movies.filter((movie) =>
          movie.name.toLowerCase().includes(state.searchQuery.toLowerCase())
        );
      }
    },

    clearFavorites: (state) => {
      state.favoriteMovies = [];
    },
  },
});

export const { toggleFavorite, setSearchQuery, addMovie, clearFavorites } = moviesSlice.actions;
export default moviesSlice.reducer;


