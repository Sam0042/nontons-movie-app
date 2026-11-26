import CardsContainer from "../components/CardsContainer"
import Navbar from "../components/Navbar"

function Favourites({ datas, favourites, setFavourites }) {
    return (
        <div>
            <Navbar favourites={favourites} />
            <div >
                {datas.length == 0 ?
                    <h1 className="text-white text-center mx-5 mt-10">You don't have any favourite movies yet, choose a movie first</h1>
                    :
                    <div>
                        <CardsContainer datas={datas} favouritesPage={true} favourites={favourites} setFavourites={setFavourites} />
                    </div>}
            </div>
        </div>
    )
}

export default Favourites