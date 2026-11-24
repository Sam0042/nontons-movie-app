import CardsContainer from "../components/CardsContainer"
import Navbar from "../components/Navbar"

function Favourites({ datas, favourites, setFavourites }) {
    return (
        <div>
            <Navbar favourites={favourites} />
            <div className="w-[92%] md:w-[80%] mx-auto mb-5">
                <p className="text-orange-700 font-bold text-xl md:text-2xl border-l-4 border-orange-700 pl-3 my-5">Favourites</p>
                {datas.length == 0 ?
                    <h1 className="text-white text-center">You don't have any favourite movies yet, Choose a movie first.</h1>
                    :
                    <div>
                        <CardsContainer datas={datas} favouritesPage={true} favourites={favourites} setFavourites={setFavourites} />
                    </div>}
            </div>
        </div>
    )
}

export default Favourites