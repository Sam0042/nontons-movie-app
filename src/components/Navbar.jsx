
import { faHeart as heartReg } from "@fortawesome/free-regular-svg-icons"
import { faMagnifyingGlass, faSearch, faHeart as heartSol } from "@fortawesome/free-solid-svg-icons"
import { faBars, faCircleUser, faXmark } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { useDebounce } from "../hooks/useDebounce"
import axios from "axios"

function Navbar({ favourites, activePath }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isSearchOpen, setIsSearchOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false);
    const [isHovered, setIsHovered] = useState(false)
    const [search, setSearch] = useState('')
    const [movies, setMovies] = useState([])
    const location = useLocation();
    const currentPath = activePath || location.pathname;

    const debounce = useDebounce(search, 400)
    const API_KEY = import.meta.env.VITE_TMDB_API_KEY
    const searchRef = useRef(null);
    const searchButtonRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 500);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        if (!debounce.trim()) {
            setMovies([]);
            return;
        }
        async function getSearch() {
            try {
                const response = await axios.get(
                    "https://api.themoviedb.org/3/search/movie",
                    {
                        params: {
                            api_key: API_KEY,
                            query: debounce,
                            page: 1
                        }
                    }
                );
                setMovies(response.data.results.slice(0, 10));
            }
            catch (err) {
                console.log(err)
            }
        }
        getSearch()

    }, [debounce])

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target) &&
                searchButtonRef.current &&
                !searchButtonRef.current.contains(e.target)) {
                setIsSearchOpen(false);
                setMovies([]);
                setSearch('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const navLinks = [
        { name: 'Now Playing', href: '/' },
        { name: 'Popular', href: '/popular' },
        { name: 'Top Rated', href: '/top-rated' },
        { name: 'Favourites', href: '/favourites' },
    ]

    return (

        <div className={`sticky top-0 z-50 ${scrolled ? 'bg-black/80' : 'bg-black'} py-2 px-4`}>
            <nav className="flex justify-between items-center w-[92%] mx-auto py-1 ">
                <Link to={'/'}>
                    <img src="/images/tab-logo.png" alt="" className="w-25" />
                </Link>
                <Link to={'/favourites'} className="md:!hidden p-1 flex justify-center relative">
                    <FontAwesomeIcon icon={heartReg} className="text-white font-bold text-2xl" />
                    <small className="text-white absolute bottom-1.5 right-[3px] bg-orange-700 rounded-full w-4 h-4 flex items-center justify-center font-bold text-[10px]">
                        {favourites.length}
                    </small>
                </Link>
                <ul className={`absolute md:static bg-black/80 md:bg-black/0 z-20 ${isMenuOpen ? 'top-full' : 'top-[-1500%]'} left-0 w-full md:w-auto flex items-center flex-col md:flex-row gap-[10vh] md:gap-10 lg:gap-20 min-h-[60vh] md:min-h-fit justify-center duration-400`}>

                    {
                        navLinks.map((link) => (
                            <li>
                                <Link to={link.href} className={`hover:text-orange-700 duration-500 text-sm ${currentPath === link.href ? 'text-yellow-400' : 'text-white'}`}>{link.name}</Link>
                            </li>
                        ))
                    }

                </ul>
                <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} className="text-orange-700 cursor-pointer md:!hidden" size="xl" onClick={() => {
                    setIsMenuOpen(!isMenuOpen),
                        setIsSearchOpen(false)
                }} />

                <Link to={'/favourites'} className="!hidden md:!block p-1 flex justify-center relative">
                    <FontAwesomeIcon icon={isHovered ? heartSol : heartReg} className="text-white font-bold text-2xl" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} />
                    <small className="text-white absolute bottom-1.5  bg-orange-700 rounded-full w-4 h-4 flex items-center justify-center font-bold text-[10px]">
                        {favourites.length}
                    </small>
                </Link>

                <FontAwesomeIcon
                    icon={faMagnifyingGlass}
                    ref={searchButtonRef}
                    className="text-gray-400 text-xl cursor-pointer" onClick={() => {
                        setIsSearchOpen(!isSearchOpen),
                            setIsMenuOpen(false)
                    }}
                />
            </nav>

            <div ref={searchRef} className={`absolute  bg-black/80  z-20 ${isSearchOpen ? 'top-full' : 'top-[-1500%]'} left-0 w-full px-5 pb-3 items-center transition-all duration-300 ease-in-out
            ${isSearchOpen
                    ? 'top-full opacity-100 visible translate-y-0'
                    : 'top-full opacity-0 invisible -translate-y-2'
                }`}>
                <form action="/" className={`relative`}>
                    <FontAwesomeIcon
                        icon={faMagnifyingGlass}
                        className="absolute left-7 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        className="bg-gray-800/70 w-full mt-3 mb-2 rounded-md h-6 pl-13 pr-4 py-5 text-white text-sm border border-transparent focus:outline-none focus:ring-0 focus:border-gray-600 italic"
                        placeholder="Find your movies..." onChange={(e) => setSearch(e.target.value)} value={search} />
                </form>
                <ul >
                    {search.trim() &&
                        (movies.length == 0 ?
                            <li className="bg-gray-800/70 w-full mb-2 rounded-md px-4 py-2 lg:py-1 text-white text-sm border border-transparent flex items-center ">
                                <p className=" ml-3 font-bold">No Results</p>
                            </li> :
                            movies.map((movie) => (
                                <Link to={`/detail/${movie.id}`}>
                                    <li onClick={() => setIsSearchOpen(false)} key={movie.id} className="bg-gray-800/70 w-full mb-2 rounded-md px-4 py-2 lg:py-1 text-white text-sm border border-transparent flex items-center cursor-pointer hover:bg-gray-800">
                                        <FontAwesomeIcon icon={faMagnifyingGlass} className="mr-2 ml-3" /> {movie.title} {movie.release_date != '' && `(${movie.release_date.toString().slice(0, 4)})`}
                                    </li>
                                </Link>
                            )))}
                </ul>
            </div>
        </div>
    )
}

export default Navbar
