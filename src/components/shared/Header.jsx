import Container from "./Container";
import { NavLink } from "react-router";
import Logo from "./Logo";
import { navLinks } from "../../data/navLinks";

function Header() {
    return (
        <header className="h-18 w-full border-b border-black/5 sticky top-0 z-50">
            <Container styles="h-full">
                <nav className="h-full flex items-center justify-between">
                   <Logo /> 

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
            </Container>
        </header>
    )
}

export default Header;