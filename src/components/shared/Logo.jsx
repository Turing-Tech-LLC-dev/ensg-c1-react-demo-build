import BrandLogo from "../../assets/logo.png";

function Logo() {
    return (
        <figure className="flex items-center gap-3">
            <img 
                src={BrandLogo} 
                alt="Brand logo"
                width="45"
            />
            <figcaption className="font-bold">
                React Demo
            </figcaption>
        </figure>
    )
}

export default Logo;