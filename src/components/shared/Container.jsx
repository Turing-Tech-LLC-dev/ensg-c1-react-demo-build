function Container({children, styles}) {
    return (
        <div className={`w-9/10 mx-auto ${styles}`}>
            {children}
        </div>
    )
}

export default Container;