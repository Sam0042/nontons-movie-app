import { useEffect, useState } from "react"
import CardsContainer from "../components/CardsContainer"
import Hero from "../components/Hero"
import Navbar from "../components/Navbar"
import axios from "axios"
import PagesSkeletonLoading from "../components/PagesSkeletonLoading"

function Home({ API_KEY, setFavourites, favourites }) {
    const [movies, setMovies] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function getMovies() {
            try {
                const URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}`
                const response = await axios(URL)
                setMovies(response.data.results)
            }
            catch (error) {
                console.log(error.message)
            }
            finally {
                setIsLoading(false)
            }
        } getMovies()
    }, [])

    return (
        <div>
            <Navbar favourites={favourites} />

            {isLoading && (
                <PagesSkeletonLoading />
            )}
            {!isLoading && movies &&
                <div>
                    <Hero apiKey={API_KEY} setFavourites={setFavourites} favourites={favourites} />
                    <CardsContainer datas={movies} setDatas={setMovies} setFavourites={setFavourites} favourites={favourites} />
                </div>}
        </div>
    )
}

export default Home