import { useEffect, useState } from "react"
import CardsContainer from "../components/CardsContainer"
import Hero from "../components/Hero"
import Navbar from "../components/Navbar"
import axios from "axios"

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

                <div>
                    <div className="animate-pulse relative w-full h-[60vh] md:h-[50vh] lg:h-[500px] lg:h-[90vh] bg-gray-800">

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>

                        {/* Movie Information */}
                        <div className="absolute bottom-0 mb-5 left-0 z-20 w-full px-[5%] pb-4 md:px-[10%] lg:px-[20%]">

                            {/* Movie Title */}
                            <div className="bg-gray-800 h-7 md:h-10 w-3/4 md:w-1/2 rounded mb-3"></div>

                            {/* Tagline */}
                            <div className="bg-gray-800 h-4 md:h-6 w-2/3 md:w-1/3 rounded mb-3"></div>

                            {/* Mobile Overview */}
                            <div className="space-y-2 mb-3">
                                <div className="bg-gray-800 h-4 w-full rounded"></div>
                                {/* <div className="bg-gray-800 h-3 w-full rounded"></div> */}
                                <div className="bg-gray-800 h-4 w-3/4 rounded"></div>
                            </div>

                            {/* Metadata + Love Button */}
                            <div className="flex items-center justify-between mt-2">

                                <div className="flex-1 space-y-3">
                                    {/* Genres */}
                                    <div className="bg-gray-800 h-3 md:h-5 w-2/3 md:w-1/3 rounded"></div>

                                    {/* Release Year, Runtime, Rating */}
                                    <div className="flex items-center gap-2">
                                        <div className="bg-gray-800 h-3 md:h-5 w-10 rounded"></div>

                                        <div className="bg-gray-800 h-3 md:h-5 w-12 rounded"></div>

                                        <div className="bg-gray-800 h-3 md:h-5 w-10 rounded"></div>
                                    </div>
                                </div>
                            </div>
                            {/* Watch Trailer Button */}
                            <div className="bg-gray-800 rounded-lg w-full lg:w-[50vh] h-12 md:h-10 mt-3"></div>


                        </div>
                    </div>
                    <div className="w-[92%] md:w-[80%] mx-auto mb-5 animate-pulse">
                        {/* Heading Skeleton */}
                        <div className="h-7 w-40 bg-gray-800 rounded border-l-4 pl-3 my-5"></div>

                        {/* Grid Skeleton */}
                        <div className={`grid gap-2 grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8'
                            }`}>
                            {Array.from({ length: 6 }).map((_, index) => (
                                <div key={index} className="min-w-0">
                                    {/* Poster */}
                                    <div className="aspect-[2/3] w-full bg-gray-800 rounded-lg"></div>

                                    {/* Movie Title */}
                                    <div className="h-3 w-3/4 bg-gray-800 rounded mt-2"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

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