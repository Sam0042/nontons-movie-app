import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import { Link, useLocation } from "react-router-dom";
import { useDebounce } from "../hooks/useDebounce";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function CardsContainer({ datas, setDatas, setFavourites, favouritesPage, favourites }) {
    const location = useLocation()
    const [search, setSearch] = useState('')
    const debounce = useDebounce(search, 500)

    const filteredMovies = datas.filter((movie) =>
        movie.title.toLowerCase().includes(debounce.toLowerCase()) ||
        movie.release_date?.split("-")[0].includes(debounce)
    );

    return (
        <div>
            <div className="relative max-w-xs mx-auto lg:mt-5">
                <form action="/" className="relative">
                    <FontAwesomeIcon
                        icon={faMagnifyingGlass}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        className="bg-gray-800 w-full my-3 rounded-md h-6 pl-10 pr-4 py-5 text-white text-sm border border-transparent focus:outline-none focus:ring-0 focus:border-gray-600"
                        placeholder="Search by title or release year..."
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </form>
            </div>
            <div className="w-[92%] md:w-[80%] mx-auto mb-5">
                <p className="text-orange-700 font-bold text-xl md:text-2xl border-l-4 border-orange-700 pl-3 my-5">
                    {
                        location.pathname === '/' ? 'Now Playing' :
                            location.pathname === '/popular' ? 'Popular Movies' :
                                location.pathname === '/top-rated' ? 'Top Rated' :
                                    location.pathname === '/up-coming' ? 'Up Coming' : ''
                    }
                </p>
                {
                    filteredMovies.length != 0 ?
                        <div className={`grid gap-2 ${favouritesPage ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7'
                            : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7'}`}>

                            {filteredMovies.map((data) => {
                                return (
                                    <Link to={`/detail/${data.id}`} key={data.id} state={{ from: location.pathname }}>
                                        <MovieCard data={data} key={data.id} setFavourites={setFavourites} favourites={favourites} favouritesPage={favouritesPage} />
                                    </Link>
                                )
                            })}
                        </div>
                        :
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <h2 className="text-xl font-semibold text-white">
                                No movies found
                            </h2>

                            <p className="text-gray-400 mt-2">
                                We couldn't find any movies matching "{debounce}".
                            </p>

                            <p className="text-gray-500 text-sm mt-1">
                                Try searching with a different title or keyword.
                            </p>
                        </div>
                }
            </div>
        </div>
    )
}

export default CardsContainer