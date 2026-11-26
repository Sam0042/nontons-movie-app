import { useEffect, useState } from "react"
import CardsContainer from "../components/CardsContainer"
import Hero from "../components/Hero"
import Navbar from "../components/Navbar"
import axios from "axios"
import PagesSkeletonLoading from "../components/PagesSkeletonLoading"

function Popular({ API_KEY, favourites, setFavourites }) {
    const [popular, setPopular] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function getPopular() {
            try {
                const URL = `https://api.themoviedb.org/3//movie/popular?api_key=${API_KEY}&page=1`
                const response = await axios(URL)
                setPopular(response.data.results)
            }
            catch (error) {
                console.log(error.message)
            }
            finally {
                setIsLoading(false)
            }
        }
        getPopular()
    }, [])

    return (
        <div>
            <Navbar favourites={favourites} />

            {isLoading && (
                <PagesSkeletonLoading />
            )}
            {!isLoading && popular &&
                <div>
                    <Hero apiKey={API_KEY} setFavourites={setFavourites} favourites={favourites} />
                    <CardsContainer datas={popular} setFavourites={setFavourites} favourites={favourites} />
                </div>}
        </div>
    )
}

export default Popular