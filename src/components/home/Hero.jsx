import Container from "../shared/Container";
import { Link } from "react-router";
import HeroImage from "../../assets/hero-image.webp";

function Hero() {
    return (
        <section className="w-full min-h-[calc(100vh-4.5rem)] md:min-h-[calc(50vh-4.5rem)] lg:min-h-[calc(80vh-4.5rem)] ">
            <Container styles="h-full grid grid-cols-1 md:grid-cols-2 gap-8 py-10">
                <div className="flex flex-col justify-center gap-6">
                    <h1 className="font-bold text-4xl">Welcome to React Demo</h1>
                    <p className="lg:text-lg">
                        A simple application to practice core react concepts such as components, state, props, fetching data, routing, and more.
                    </p>

                    <Link 
                        className="bg-primary text-white py-3 px-8 self-start rounded-2xl"
                        to="/users"
                    >
                        View Users
                    </Link>
                </div>

                <figure className="h-full w-full flex items-center">
                    <img 
                        src={HeroImage} 
                        alt="A lady software engineer building an app on her system" 
                        className="w-full h-full object-cover rounded-xl"
                    />
                </figure>
            </Container>
        </section>
    )
}

export default Hero;