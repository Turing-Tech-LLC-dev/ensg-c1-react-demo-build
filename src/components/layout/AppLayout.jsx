import { Outlet } from "react-router";
import Header from "../shared/Header";
import Footer from "../shared/Footer";

function AppLayout() {
    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer />
        </>
    )
}

export default AppLayout;