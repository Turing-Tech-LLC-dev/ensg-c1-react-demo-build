function FeaturesCard({feature}) {
    const Icon = feature.icon;
    return (
        <article className="flex flex-col gap-4 border border-black/10 shadow-xl bg-white-shade py-10 px-4 lg:px-6 rounded-3xl">
            <span className="bg-blue-100/50 w-8 h-8 flex justify-center items-center rounded">
                <Icon size="18" color="#2563ea" />
            </span>

            <h3 className="font-bold">
                {feature.title}
            </h3>

            <p>
                {feature.desc}
            </p>
        </article>
    )
}

export default FeaturesCard;