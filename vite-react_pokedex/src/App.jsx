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

    const promises = results.map(pokemon => {
        return fetch((pokemon.url), {})
    })

    Promise.all(promises)
        .then(responses => {
            const jsonPromises = responses.map(response => {
                response.json().then(data => {})
            })
        })


  return (
    <>
        <Header />

        <main>
            <Search />
            <PokemonGrid
                name={pokemon?.name}
            />
        </main>
    </>
  )
}

export default App
