import PokemonCard from './PokemonCard.jsx'

function PokemonGrid({ pokemon }) {
    return (
        <div className="pokemon-grid">
            {pokemon.map((pokemon) => (
                <PokemonCard
                    key={pokemon.id}
                    name={pokemon.name}
                    img={pokemon.sprites.front_default}
                    number={pokemon.id}
                    type={pokemon.types[0].type.name}
                />
            ))}
        </div>
    )
}

export default PokemonGrid