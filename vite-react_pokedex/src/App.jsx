import {useEffect, useState} from 'react'
import './App.css'
import Header from './Header.jsx'
import Search from './Search.jsx'
import PokemonGrid from './PokemonGrid.jsx'

function App() {
    const [pokemon, setPokemon] = useState(null)
    useEffect(() => {
        fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
            .then(response => response.json())
            .then(data => setPokemon(data))
    }, [])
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
