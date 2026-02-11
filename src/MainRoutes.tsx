import { BrowserRouter as Router , Routes, Route } from 'react-router-dom'
import HomePage from "@/screens/home/HomePage";
import { MovieDetails } from "@/screens/movie/MovieDetails";
import { Layout } from "@/components/Layout";
import { ROUTES } from "@/shared/constants";

export const MainRoutes = () => {
  return (
      <Router>
        <Routes>
          <Route element={<Layout/>}>
            <Route
                path={ROUTES.HOME}
                element={<HomePage/>}
            />
            <Route
                path={ROUTES.MOVIE_DETAILS}
                element={<MovieDetails/>}
            />
          </Route>
        </Routes>
      </Router>
  )
}