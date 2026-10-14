import {useState} from "react";

function Search({onPokemonEncontrado}) {
    const [termoBusca, setTermoBusca] = useState("")

    const lidarMudanca = (event) => {
        setTermoBusca(event.target.value)
    }

    const lidarBusca = (event) => {
        event.preventDefault()
        const url = `https://pokeapi.co/api/v2/pokemon/${termoBusca}`
        fetch(url)
            .then(response => {
                if (response.ok) {
                    return response.json()
                }else{
                    throw new Error("Pokémon não encontrado")
                }
            })
            .then(data=>{
                onPokemonEncontrado(data);
            })
            .catch(error => console.error(error));
    }
    return (
        <div className="search-container">
            <form onSubmit={lidarBusca}>
                <input
                    type="text"
                    placeholder="Search Pokémon..."
                    onChange={lidarMudanca}
                    value={termoBusca.trim()}
                />
                <button>Search</button>
            </form>
        </div>
    )
}

export default Search;