function PokemonCard(props) {
    return (
        <article className="pokemon-card">
            <span className="pokemon-region">{props.regiao}</span>
            <img
                src={props.img}
                alt={props.name}
            />

            <span className="pokemon-number">{props.number}</span>

            <h2>{props.name}</h2>

            <div className="pokemon-types">
                {props.type.map((type) => (
                    <span key={type} className={`type type-${type}`}>
                        {type}
                    </span>
                ))}
            </div>
        </article>
    )
}

export default PokemonCard