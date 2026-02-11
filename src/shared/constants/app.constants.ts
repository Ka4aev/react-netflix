export const APP_NAME = 'Netflix Clone';

export const ROUTES = {
  HOME: '/',
  MOVIE_DETAILS: '/movie/:id',
  getMovieDetailsPath: (id: string) => `/movie/${id}`
} as const;

export const SEARCH_DEBOUNCE_DELAY = 400;

export const ASSETS = {
  LOGO: '/netflix.jpg'
} as const;

