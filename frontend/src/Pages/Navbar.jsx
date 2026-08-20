import { useEffect, useState } from 'react'
import image from '../../public/navpic.jpg'

import {Link} from 'react-router-dom'

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [scroll,setScroll]=useState(false);

    useEffect(() => {
    const handleScroll = () => {
        setScroll(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
}, []);
    return (
        <>
            {/* this is the main div*/}
            <div className={`min-h-16 md:h-24  text-white flex flex-wrap md:flex-nowrap justify-between md:justify-around
                 items-center px-4 py-2 md:py-0 sticky top-0 
                 ${
                    scroll ? 'bg-[#2e2f34]' : 'bg-[#3a3b41]'
                 }`
                 }>
                
                {/* Logo */}
                <div className='flex gap-2 items-center'>
                    <img
                        className='w-12 h-12 md:w-19 md:h-19 rounded-full transition-all duration-500 ease-in-out hover:scale-110 object-cover'
                        src={image} alt="dress product" />
                    <h3 className="text-sm md:text-base whitespace-nowrap">AB collection</h3>
                </div>

                {/* Hamburger button - mobile only */}
                <button
                    className="md:hidden text-2xl"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? '✕' : '☰'}
                </button>

                {/* Nav links */}
                <ul className={`
                    ${menuOpen ? 'flex' : 'hidden'} 
                    md:flex flex-col md:flex-row gap-4 md:gap-23 
            c        w-full md:w-auto 
                    order-3 md:order-none
                    py-3 md:py-0
                    text-center md:text-left
                `}>
                    <Link className="cursor-pointer hover:text-gray-300" to="/">Home</Link>
                    <Link className="cursor-pointer hover:text-gray-300" to="/sign">SignUp</Link>
                    <Link className="cursor-pointer hover:text-gray-300" to="/login">Login</Link>
                    <Link className="cursor-pointer hover:text-gray-300" to="/cart">MyCart</Link>
                    <Link className="cursor-pointer hover:text-gray-300" to="/analytics">Analytics</Link>
                    </ul>

                {/* Search - hidden on mobile unless menu open, or always visible below md */}
                <div className={`
                    ${menuOpen ? 'flex' : 'hidden'} 
                    md:flex gap-2 
                    w-full md:w-auto 
                    order-4 md:order-none
                    pb-3 md:pb-0
                `}>
                    <input
                        className="px-3 py-1.5 text-center flex-1 md:flex-none rounded"
                        type="text" placeholder="search" />
                    <button
                        className="border px-3 py-1.5 md:py-0 rounded whitespace-nowrap"
                    >Search</button>
                </div>
            </div>
        </>
    )
}
export default Navbar