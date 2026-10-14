import PokemonCard from './PokemonCard.jsx'

function PokemonGrid({ pokemon }) {
    return (
        <div className="pokemon-grid">
            {pokemon.map((pokemon) => (
                <PokemonCard
                    key={pokemon.id}
                    regiao={pokemon.regiao}
                    name={pokemon.name}
                    img={pokemon.sprites.front_default}
                    number={pokemon.id}
                    type={pokemon.types.map((item) => item.type.name)}
                />
            ))}
        </div>
    )
}

export default PokemonGrid