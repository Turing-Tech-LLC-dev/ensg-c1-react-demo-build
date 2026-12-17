import { X } from "lucide-react";
import { navLinks } from "../../data/navLinks";
import { NavLink } from "react-router";

function MobileDropdown({onHideDropdown, isMenuOpen}) {
    return (
        <nav 
            className={`w-3/5 max-w-70 bg-white border-l border-black/10 fixed top-0 transition-all duration-300 ease-in-out ${isMenuOpen ? "right-0 pointer-events-auto" : "-right-80 pointer-events-none"} z-70 py-10 px-6 h-screen flex justify-center items-center lg:hidden shadow-2xl`}
        >
            <button 
                aria-label="Close Navigation"
                className="absolute right-4 top-4 border border-black/20 p-1 rounded"
                onClick={onHideDropdown}
            >
                <X />
            </button>

            <ul className="flex flex-col gap-4">
                {
                    navLinks.map(link => (
                        <li key={link.id}>
                            <NavLink
                                to={link.path}
                                className={({ isActive }) => `text-xl font-semibold ${isActive ? "text-primary" : "text-black"}`
                                }
                            >
                                {link.text}
                            </NavLink>
                        </li>
                    ))
                }
            </ul>
        </nav>
    )
}

export default MobileDropdown;