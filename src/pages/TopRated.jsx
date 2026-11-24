import { useEffect, useState } from "react"
import CardsContainer from "../components/CardsContainer"
import Hero from "../components/Hero"
import Navbar from "../components/Navbar"
import axios from "axios"
import PagesSkeletonLoading from "../components/PagesSkeletonLoading"

function TopRated({ datas, API_KEY, setFavourites, favourites }) {
    const [topRated, setTopRated] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function getTopRated() {
            try {
                const URL = `https://api.themoviedb.org/3//movie/top_rated?api_key=${API_KEY}`
                const response = await axios(URL)
                setTopRated(response.data.results)
            }
            catch (error) {
                console.log(error.message)
            }
            finally {
                setIsLoading(false)
            }
        } getTopRated()
    }, [])

    return (
        <div>
            <Navbar favourites={favourites} />

            {isLoading && (

                <PagesSkeletonLoading />

            )}
            {!isLoading && topRated &&
                <div>
                    <Hero apiKey={API_KEY} setFavourites={setFavourites} favourites={favourites} />
                    <CardsContainer datas={topRated} setFavourites={setFavourites} favourites={favourites} />
                </div>}
        </div>
    )
}

export default TopRated