import { faCirclePlay, faHeart, faSearch, faStar } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useEffect, useState } from "react"
import axios from 'axios'


function Hero({ apiKey, setFavourites, favourites }) {
    const [movies, setMovies] = useState('')
    const API_KEY = apiKey
    const trailer = movies && `https://www.youtube.com/watch?v=${movies.videos.results[0].key}`

    const isFavourite = favourites.some(movie => movie.id === movies.id)

    function handleClick(e) {
        e.preventDefault()
        setFavourites(prevData =>
            prevData.some(movie => movie.id === movies.id)
                ? prevData.filter(movie => movie.id !== movies.id)
                : [...prevData, movies]
        )
    }

    useEffect(() => {
        getDetailMovies()
    }, [])

    async function getTrendingMovies() {
        const URL = `https://api.themoviedb.org/3/trending/movie/day?api_key=${API_KEY}`
        const response = await axios(URL)
        return response.data.results[0]
    }

    async function getDetailMovies() {
        const trendingMovies = await getTrendingMovies()
        const id = trendingMovies.id
        const URL = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&append_to_response=videos`
        const response = await axios(URL)
        setMovies(response.data)
    }
    const genres = movies && movies.genres.map((genre) => genre.name).join(', ')
    return (
        <div
            className="relative w-full h-[60vh] md:h-[360px] lg:h-[500px] bg-cover bg-center z-10"
            style={{
                backgroundImage: `url(https://image.tmdb.org/t/p/original${movies.backdrop_path})`
            }}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent"></div>

            {/* Movie information */}
            <div className="absolute bottom-0 mb-5 left-0 z-20 w-full px-[5%] pb-4 md:px-[10%] lg:px-[20%] text-gray-300">

                <h1 className="font-bold text-2xl md:text-4xl">
                    {movies.title}
                </h1>

                {movies.tagline != '' && <p className="italic text-md md:text-xl text-gray-200">
                    "{movies.tagline}"
                </p>}

                <p className="text-xs md:text-base md:mt-2 max-w-full lg:text-lg text-justify">
                    {movies.overview}
                </p>
                <div className="mt-2 text-xs md:text-lg">
                    {/* Genres */}
                    <div>
                        {genres}
                    </div>

                    {/* Release year, Runtime, Rating */}
                    <div className="flex items-center gap-2 mt-1">
                        <span>{movies.release_date?.split('-')[0]}</span>
                        <span className="text-2xl font-bold">·</span>

                        <span>
                            {movies.runtime
                                ? `${Math.floor(movies.runtime / 60)}h ${movies.runtime % 60}m`
                                : 'Runtime N/A'}
                        </span>

                        <span className="text-2xl font-bold">·</span>

                        <span className="text-yellow-500">
                            <FontAwesomeIcon icon={faStar} className="mr-1" />
                            {movies.vote_average > 0 ? movies.vote_average : 'TBD'}
                        </span>
                    </div>
                </div>

                <div className="flex  p-2 justify-normal items-center pl-0 ">
                    <a href={trailer}><button className="bg-orange-700 rounded-lg hover:bg-orange-600 duration-500 px-3 py-2 mt-1 font-bold flex items-center justify-center text-xs cursor-pointer w-full md:w-xs md:text-lg md:mt-5">
                        <FontAwesomeIcon icon={faCirclePlay} className="mr-1 text-xs md:text-lg font-regular" /> Watch Trailer</button>
                    </a>
                    <a ><button className="group ml-2  bg-gray-800 rounded-lg px-2 py-2.5 md:py-3 mt-1 font-bold flex items-center justify-center text-xs cursor-pointer w-full md:text-xl md:mt-5 duration-500 hover:bg-gray-700" onClick={(e) => handleClick(e)}>

                        <FontAwesomeIcon icon={faHeart} className={`mx-auto text-md font-regular duration-500 group-hover:text-gray-500 ${!isFavourite ? 'text-gray-300 ' : 'text-orange-700'}`} /></button>
                    </a>
                </div>

            </div>
        </div>
    )
}

export default Hero