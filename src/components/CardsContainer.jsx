import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import { Link, useLocation } from "react-router-dom";

function CardsContainer({ datas, setFavourites, favouritesPage, favourites }) {
    const location = useLocation()
    return (
        <div className="w-[92%] md:w-[80%] mx-auto mb-5">
            <p className="text-orange-700 font-bold text-xl md:text-2xl border-l-4 border-orange-700 pl-3 my-5">
                {
                    location.pathname === '/' ? 'Now Playing' :
                        location.pathname === '/popular' ? 'Popular Movies' :
                            location.pathname === '/top-rated' ? 'Top Rated' :
                                location.pathname === '/up-coming' ? 'Up Coming' : ''
                }
            </p>
            <div className={`grid gap-2 ${favouritesPage ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6'
                : 'grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8'}`}>
                {datas.map((data) => {
                    return (
                        <Link to={`/detail/${data.id}`} key={data.id} state={{ from: location.pathname }}>
                            <MovieCard data={data} key={data.id} setFavourites={setFavourites} favourites={favourites} favouritesPage={favouritesPage} />
                        </Link>
                    )
                })}
            </div>
        </div>
    )
}

export default CardsContainer