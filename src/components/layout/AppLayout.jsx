import { Outlet } from "react-router";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import MobileDropdown from "../shared/MobileDropdown";
import { useState } from "react";

function AppLayout() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const displayDropdown = () => setIsDropdownOpen(true);
    const hideDropdown = () => setIsDropdownOpen(false);

    return (
        <>
            <Header onDisplayDropdown={displayDropdown} />
            {
                isDropdownOpen &&
                <MobileDropdown onHideDropdown={hideDropdown} isMenuOpen={isDropdownOpen} />
            }
            <main>
                <Outlet />
            </main>
            <Footer />
        </>
    )
}

export default AppLayout;