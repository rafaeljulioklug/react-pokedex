function PokemonCard(props) {
    return (
        <article className="pokemon-card">
            <img
                src={props.img}
                alt={props.name}
            />

            <span className="pokemon-number">{props.number}</span>

            <h2>{props.name}</h2>

            <div className="pokemon-types">
                <span className={`type type-${props.type}`}>{props.type}</span>
            </div>
        </article>
    )
}

export default PokemonCard