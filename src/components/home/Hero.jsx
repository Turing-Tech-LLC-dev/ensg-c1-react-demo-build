import Container from "../shared/Container";
import { Link } from "react-router";
import ReactLogo from "../../assets/react.svg";

function Hero() {
    return (
        <section className="w-full h-[calc(100vh-4.5rem)] lg:h-[calc(80vh-4.5rem)] ">
            <Container styles="h-full grid grid-cols-1 md:grid-cols-2 ">
                <div className="flex flex-col justify-center gap-4">
                    <h1 className="font-bold text-4xl">Welcome to React Demo</h1>
                    <p>
                        A simple application to practice core react concepts such as components, state, props, fetching data, routing, and more.
                    </p>

                    <Link 
                        className="bg-primary text-white py-2.5 px-8 self-start rounded-2xl"
                        to="/users"
                    >
                        View Users
                    </Link>
                </div>

                <figure className="h-full w-full flex items-center">
                    <div className="w-full max-w-100 bg-primary/10 h-17/20 md:max-h-90 flex justify-center items-center">
                        <img 
                            src={ReactLogo} 
                            alt="React logo" 
                            className="w-50"
                        />
                    </div>
                </figure>
            </Container>
        </section>
    )
}

export default Hero;