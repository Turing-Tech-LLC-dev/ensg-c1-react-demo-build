import FeaturesList from "../components/home/FeaturesList";
import Hero from "../components/home/Hero";
import Container from "../components/shared/Container";

function HomePage() {
    return (
        <>
            <Hero />
            <section className="w-full mt-16 bg-white border-t border-b border-black/10 py-12">
                <Container styles="flex flex-col gap-6">
                    <h2 className="font-bold text-2xl lg:text-3xl">Features</h2>
                    <FeaturesList />
                </Container>
            </section>
        </>
    )
}

export default HomePage;