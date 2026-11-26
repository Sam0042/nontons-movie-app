import { useLocation, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCirclePlay, faHeart, faStar } from "@fortawesome/free-solid-svg-icons";

export default function MovieDetail({ API_KEY, favourites, setFavourites }) {
    const location = useLocation();

    const from = location.state?.from || '/';

    const { id } = useParams()
    const [movie, setMovie] = useState('')
    const [isLoading, setIsLoading] = useState(true)
    const trailer = movie.videos?.results?.length > 0
        ? `https://www.youtube.com/watch?v=${movie.videos.results[0].key}`
        : null
    const navigate = useNavigate()
    const isFavourite = favourites.some(data => data.id === movie.id)
    function handleClick(e) {
        e.preventDefault()
        setFavourites(prevData =>
            prevData.some(data => data.id === movie.id)
                ? prevData.filter(data => data.id !== movie.id)
                : [...prevData, movie]
        )
    }

    useEffect(() => {
        async function fetchData() {
            try {
                const URL = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&append_to_response=videos`
                const response = await axios.get(URL)
                setMovie(response.data)
            } catch (error) {
                console.log(error.message)
            } finally {
                setIsLoading(false)
            }
        }
        fetchData()
    }, [id])
    const genres = movie && movie.genres.map((genre) => genre.name).join(', ')
    return (
        <div>
            <Navbar favourites={favourites} activePath={from} />
            {isLoading && (
                <div className="animate-pulse relative w-full h-[90vh] bg-gray-800">


                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
                    {/* Back Button */}
                    <div className="absolute top-4 left-4 w-10 h-10 rounded-md bg-gray-700 lg:bg-gray-800  lg:left-8 lg:top-1/2"></div>

                    {/* Movie Information */}
                    <div className="absolute bottom-0 mb-5 left-0 z-20 w-full px-[5%] pb-4 md:px-[10%] lg:px-[20%]">

                        {/* Movie Title */}
                        <div className="bg-gray-800 h-7 md:h-10 w-3/4 md:w-1/2 rounded mb-3"></div>

                        {/* Tagline */}
                        <div className="bg-gray-800 h-4 md:h-6 w-2/3 md:w-1/3 rounded mb-3"></div>

                        {/* Mobile Overview */}
                        <div className="space-y-2 mb-3">
                            <div className="bg-gray-800 h-4 w-full rounded"></div>
                            <div className="bg-gray-800 h-4 w-full rounded"></div>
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
                // <div className="animate-pulse relative w-full h-[90vh] bg-gray-800">

                //     {/* Back Button */}
                //     <div className="absolute top-4 left-4 w-10 h-10 rounded-md bg-gray-800  lg:left-8 lg:top-1/2"></div>

                //     {/* Gradient Overlay */}
                //     <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>

                //     {/* Movie Information */}
                //     <div className="absolute bottom-0 mb-5 left-0 z-20 w-full px-[5%] pb-4 md:px-[10%] lg:px-[20%]">

                //         {/* Movie Title */}
                //         <div className="bg-gray-800 h-7 md:h-10 w-3/4 md:w-1/2 rounded mb-3"></div>

                //         {/* Tagline */}
                //         <div className="bg-gray-800 h-4 md:h-6 w-2/3 md:w-1/3 rounded mb-3"></div>

                //         {/* Mobile Overview */}
                //         <div className="block md:hidden space-y-2 mb-3">
                //             <div className="bg-gray-800 h-3 w-full rounded"></div>
                //             <div className="bg-gray-800 h-3 w-full rounded"></div>
                //             <div className="bg-gray-800 h-3 w-3/4 rounded"></div>
                //         </div>

                //         {/* Metadata + Love Button */}
                //         <div className="flex items-center justify-between mt-2">

                //             <div className="flex-1 space-y-3">
                //                 {/* Genres */}
                //                 <div className="bg-gray-800 h-3 md:h-5 w-2/3 md:w-1/3 rounded"></div>

                //                 {/* Release Year, Runtime, Rating */}
                //                 <div className="flex items-center gap-2">
                //                     <div className="bg-gray-800 h-3 md:h-5 w-10 rounded"></div>
                //                     <div className="bg-gray-800 h-3 md:h-5 w-1 rounded-full"></div>
                //                     <div className="bg-gray-800 h-3 md:h-5 w-12 rounded"></div>
                //                     <div className="bg-gray-800 h-3 md:h-5 w-1 rounded-full"></div>
                //                     <div className="bg-gray-800 h-3 md:h-5 w-10 rounded"></div>
                //                 </div>
                //             </div>


                //         </div>

                //         {/* Desktop Overview */}
                //         <div className="hidden md:block space-y-3 mt-4">
                //             <div className="bg-gray-800 h-4 w-full max-w-xl rounded"></div>
                //             <div className="bg-gray-800 h-4 w-full max-w-xl rounded"></div>
                //             <div className="bg-gray-800 h-4 w-2/3 max-w-xl rounded"></div>
                //         </div>

                //         {/* Watch Trailer Button */}
                //         <div className="bg-gray-800 rounded-lg w-full lg:w-[50vh] h-12 md:h-10 mt-3"></div>


                //     </div>
                // </div>

            )}

            {movie && !isLoading && (
                <div>
                    <div
                        className="relative w-full h-[90vh] bg-cover bg-center z-10"
                        style={{
                            backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path ? movie.backdrop_path : movie.poster_path})`
                        }}
                    >
                        {/* Back Button - Mobile & Tablet */}
                        <button
                            onClick={() => navigate(-1)}
                            className="absolute top-4 left-4 z-30 w-10 h-10 rounded-md bg-black/50 flex items-center justify-center text-white hover:bg-orange-700 duration-300 cursor-pointer lg:hidden"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>

                        {/* Bottom Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>

                        {/* Left Gradient - Desktop */}
                        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-black/50 via-black/40 to-transparent"></div>

                        {/* Back Button - Desktop */}
                        <button
                            onClick={() => navigate(-1)}
                            className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-md bg-black/50 items-center justify-center text-white border-[0.5px] border-gray-700 hover:bg-orange-700 duration-300 cursor-pointer"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>

                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>


                        {/* Movie information */}
                        <div className="absolute bottom-0 mb-5 left-0 z-20 w-full px-[5%] pb-4 md:px-[10%] lg:px-[20%] text-gray-300">

                            <h1 className="font-bold text-2xl md:text-4xl">
                                {movie.title}
                            </h1>

                            {movie.tagline != '' && <p className="italic text-md md:text-xl text-gray-200">
                                "{movie.tagline}"
                            </p>}

                            <p className="text-xs md:text-base md:mt-2 max-w-full lg:text-lg text-justify">
                                {movie.overview}
                            </p>


                            {/* Movie metadata + Love button */}
                            <div className="flex items-center justify-between mt-2">

                                <div className="mt-2 text-xs md:text-lg">
                                    {/* Genres */}
                                    <div>
                                        {genres}
                                    </div>

                                    {/* Release year, Runtime, Rating */}
                                    <div className="flex items-center gap-2 mt-1">
                                        <span>{movie.release_date?.split('-')[0]}</span>
                                        <span className="text-2xl font-bold">·</span>

                                        <span>
                                            {movie.runtime
                                                ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
                                                : 'Runtime N/A'}
                                        </span>

                                        <span className="text-2xl font-bold">·</span>

                                        <span className="text-yellow-500">
                                            <FontAwesomeIcon icon={faStar} className="mr-1" />
                                            {movie.vote_average > 0 ? movie.vote_average : 'TBD'}
                                        </span>
                                    </div>
                                </div>


                                <button
                                    className="bg-gray-800 rounded-lg px-3 py-2 text-sm md:text-xl hover:bg-gray-700 duration-500 block lg:hidden cursor-pointer"
                                    onClick={(e) => handleClick(e)}
                                >
                                    <FontAwesomeIcon icon={faHeart} className={`mx-auto text-md font-regular duration-500 group-hover:text-gray-500 ${!isFavourite ? 'text-gray-300 ' : 'text-orange-700'}`} />
                                </button>
                            </div>

                            <p className="hidden text-sm md:text-base md:mt-2 max-w-xl lg:text-lg text-justify">
                                {movie.overview}
                            </p>

                            {/* Watch Trailer */}
                            {/* <a href={trailer} className="block w-full mt-3">
                                <button className="bg-orange-700 rounded-lg hover:bg-orange-600 duration-500 px-3 py-3.5 font-bold flex items-center justify-center text-sm md:text-lg cursor-pointer w-full lg:w-xs lg:py-2">
                                    {trailer && <FontAwesomeIcon icon={faCirclePlay} className="mr-2" />}
                                    {trailer ? 'Watch Trailer' : 'Trailer is not Available'}
                                </button>
                            </a> */}
                            <div className="flex items-center justify-start gap-3 mt-3">
                                <a href={trailer} className="block w-full lg:w-auto ">
                                    <button className="bg-orange-700 rounded-lg hover:bg-orange-600 duration-500 px-3 py-3.5 font-bold flex items-center justify-center text-sm md:text-lg cursor-pointer w-full lg:w-xs lg:py-2">
                                        {trailer && <FontAwesomeIcon icon={faCirclePlay} className="mr-2" />}
                                        {trailer ? 'Watch Trailer' : 'Trailer is not Available'}
                                    </button>
                                </a>

                                <button
                                    className="bg-gray-800 rounded-lg px-3 py-3 text-sm md:text-xl hover:bg-gray-700 duration-500 hidden lg:flex cursor-pointer"
                                    onClick={(e) => handleClick(e)}
                                >
                                    <FontAwesomeIcon icon={faHeart} className={`mx-auto text-md font-regular duration-500 group-hover:text-gray-500 ${!isFavourite ? 'text-gray-300 ' : 'text-orange-700'}`} />
                                </button>
                            </div>
                        </div>

                    </div>

                </div>
            )}
        </div>
    );
}