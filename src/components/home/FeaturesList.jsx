import features from "../../data/features";
import FeaturesCard from "./FeaturesCard";

function FeaturesList() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {
                features.map(feature => (
                    <FeaturesCard 
                        key={feature.id}
                        feature={feature}
                    />
                ))
            }
        </div>
    )
}

export default FeaturesList;