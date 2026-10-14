import {useEffect, useState} from 'react'
import './App.css'
import Header from './Header.jsx'
import Search from './Search.jsx'
import PokemonGrid from './PokemonGrid.jsx'
import PokemonModal from "./PokemonModal.jsx";

function App() {
    const [pokemon, setPokemon] = useState([])
    const [results, setResults] = useState([])
    const [page, setPage] = useState(1)
    const [loading, setLoading] = useState(false)
    const [pokemonSelecionado, setPokemonSelecionado] = useState(null);

    const regioes = {
        "generation-i": "Kanto",
        "generation-ii": "Johto",
        "generation-iii": "Hoenn",
        "generation-iv": "Sinnoh",
        "generation-v": "Unova",
        "generation-vi": "Kalos",
        "generation-vii": "Alola",
        "generation-viii": "Galar",
        "generation-ix": "Paldea",
    };

    const limit = 50
    const offset = (page - 1) * limit

    useEffect(() => {
        fetch(`https://pokeapi.co/api/v2/pokemon/?limit=${limit}&offset=${offset}`)
            .then(response => response.json())
            .then(data => setResults(data.results))
    }, [page])


    useEffect(() => {
        const promises = results.map(async (pokemon) => {
            const response = await fetch(pokemon.url);
            const data = await response.json();

            const speciesResponse = await fetch(data.species.url);
            const speciesData = await speciesResponse.json();

            return {
                ...data,
                regiao: regioes[speciesData.generation.name]
            };
        });

        Promise.all(promises)
            .then(data => {
                setPokemon(data);
            });
    }, [results]);


    return (
    <>
        <Header />

        <main>
            <Search onPokemonEncontrado={setPokemonSelecionado} />
            {loading ? (
                <p className="loading">Carregando Pokémon...</p>
            ) : (
                <PokemonGrid pokemon={pokemon} />
            )}

            <div className="pagination">
                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1 || loading}
                >
                    Anterior
                </button>

                <span>Página {page}</span>

                <button
                    onClick={() => setPage(page + 1)}
                    disabled={loading}
                >
                    Próxima
                </button>
            </div>
        </main>
        {pokemonSelecionado && (
            <PokemonModal
                pokemon={pokemonSelecionado}
                onClose={() => setPokemonSelecionado(null)}
            />
        )}
    </>
  )
}

export default App
