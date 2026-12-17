import Container from "./Container";
import { NavLink } from "react-router";
import Logo from "./Logo";
import { navLinks } from "../../data/navLinks";
import { Menu } from 'lucide-react';

function Header({onDisplayDropdown}) {
    return (
        <header className="h-18 w-full border-b border-black/5 sticky top-0 z-50 bg-white">
            <Container styles="h-full flex items-center justify-between">
                <Logo /> 

                <nav className="hidden lg:block">
                    <ul className="flex items-center gap-8">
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

                <button 
                    aria-label="Open Navigation" 
                    className="lg:hidden border border-black/20 p-1 rounded"
                    onClick={onDisplayDropdown}
                >
                    <Menu />
                </button>
            </Container>
        </header>
    )
}

export default Header;