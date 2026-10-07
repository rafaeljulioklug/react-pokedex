import {useEffect, useState} from 'react'
import './App.css'
import Header from './Header.jsx'
import Search from './Search.jsx'
import PokemonGrid from './PokemonGrid.jsx'

function App() {
    const [pokemon, setPokemon] = useState([])
    const [results, setResults] = useState([])
    const [page, setPage] = useState(1)

    const limit = 50
    const offset = (page - 1) * limit

    useEffect(() => {
        fetch(`https://pokeapi.co/api/v2/pokemon/?limit=${limit}&offset=${offset}`)
            .then(response => response.json())
            .then(data => setResults(data.results))
    }, [page])

    useEffect(() => {
        const promises = results.map(pokemon => {
            return fetch(pokemon.url)
                .then(response => response.json())
        })

        Promise.all(promises)
            .then(data => {
                setPokemon(data)
            })
    }, [results])

  return (
    <>
        <Header />

        <main>
            <Search />
            <PokemonGrid
                pokemon={pokemon}
            />
        </main>
    </>
  )
}

export default App
