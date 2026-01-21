import { BrowserRouter as Router , Routes, Route } from 'react-router-dom'
import App from "@/screens/home/App.tsx";
import {MovieDetails} from "@/screens/movie/MovieDetails.tsx";
import {Layout} from "@/components/Layout.tsx";

export const MainRoutes = () => {
  return (
      <Router>
        <Routes>
          <Route element={<Layout/>}>
            <Route
                path='/'
                element={<App/>}
            />
            <Route
                path='/movie/:id'
                element={<MovieDetails/>}
            />
          </Route>
        </Routes>
      </Router>
  )
}