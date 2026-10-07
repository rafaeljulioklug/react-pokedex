import PokemonCard from './PokemonCard.jsx'

function PokemonGrid(props) {

    return (
        <div className="pokemon-grid">{
            props.pokemon.map((pokemon) => (
                <PokemonCard
                    name={pokemon.name}
                    img={pokemon.sprites.front_default}
                    numer={pokemon.id}
                    type={pokemon.types[0].type.name}
                />
            ))
        }
        </div>
    )
}

export default PokemonGrid