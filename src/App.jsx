import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Popular from './pages/Popular'
import TopRated from './pages/TopRated'
import Favourites from './pages/Favourites'
import MovieDetail from './pages/MovieDetail'

function App() {
  const [favourites, setFavourites] = useState([])
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY

  return (
    <main>
      <Routes>
        <Route path='/' element={<Home API_KEY={API_KEY} setFavourites={setFavourites} favourites={favourites} />} />
        <Route path='/popular' element={<Popular API_KEY={API_KEY} favourites={favourites} setFavourites={setFavourites} />} />
        <Route path='/top-rated' element={<TopRated API_KEY={API_KEY} favourites={favourites} setFavourites={setFavourites} />} />
        <Route path='/favourites' element={<Favourites datas={favourites} favourites={favourites} setFavourites={setFavourites} />} />
        <Route path='/detail/:id' element={<MovieDetail API_KEY={API_KEY} setFavourites={setFavourites} favourites={favourites} />} />
      </Routes>
    </main>
  )
}

export default App
