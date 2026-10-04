import PokemonCard from './PokemonCard.jsx'

function PokemonGrid(props) {
    const pikachuUrl = "https://img.pokemondb.net/sprites/home/normal/2x/avif/pikachu.avif";
    const clefairyUrl = "https://img.pokemondb.net/sprites/home/normal/2x/avif/clefairy.avif";
    const froakieUrl = "https://img.pokemondb.net/sprites/home/normal/2x/avif/froakie.avif";
    const snorlaxUrl = "https://img.pokemondb.net/sprites/home/normal/2x/avif/snorlax.avif";

    return (
        <div className="pokemon-grid">
            <PokemonCard
                name={props.name}
                number="#0025"
                type="eletric"
                img={pikachuUrl}
            />
            <PokemonCard
                name="Clefairy"
                number="#0035"
                type="fairy"
                img={clefairyUrl}
            />
            <PokemonCard
                name="Froakie"
                number="#0656"
                type="water"
                img={froakieUrl}
            />
            <PokemonCard
                name="Snorlax"
                number="#0143"
                type="normal"
                img={snorlaxUrl}
            />
        </div>
    )
}

export default PokemonGrid