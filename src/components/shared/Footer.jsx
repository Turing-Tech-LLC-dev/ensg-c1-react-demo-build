import Container from "./Container";

const currentYear = new Date().getFullYear();

function Footer() {
    return (
        <footer className="border-t border-black/5 bg-white py-12">
            <Container styles="flex justify-center">
                <p className="text-black/40 text-sm font-semibold">
                    &copy; {currentYear} React Demo. All rights reserved. 
                </p>
            </Container>
        </footer>
    )
}

export default Footer;