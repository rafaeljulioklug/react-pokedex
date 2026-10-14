
import { useEffect, useState } from "react";

function PokemonModal({ pokemon, onClose }) {
    const [regiao, setRegiao] = useState("");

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

    useEffect(() => {
        async function buscarRegiao() {
            try {
                const response = await fetch(pokemon.species.url);
                const species = await response.json();

                setRegiao(
                    regioes[species.generation.name] || "Desconhecida"
                );
            } catch (error) {
                console.error("Erro ao buscar região:", error);
                setRegiao("Desconhecida");
            }
        }

        buscarRegiao();
    }, [pokemon]);

    useEffect(() => {
        function lidarTecla(event) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        window.addEventListener("keydown", lidarTecla);

        return () => {
            window.removeEventListener("keydown", lidarTecla);
        };
    }, [onClose]);

    const imagem =
        pokemon.sprites.other["official-artwork"].front_default ||
        pokemon.sprites.front_default;

    return (
        <div
            className="pokemon-modal-overlay"
            onClick={onClose}
        >
            <div
                className="pokemon-modal"
                role="dialog"
                aria-modal="true"
                aria-label={`Detalhes de ${pokemon.name}`}
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="pokemon-modal-close"
                    onClick={onClose}
                    aria-label="Fechar popup"
                >
                    &times;
                </button>

                <img
                    className="pokemon-modal-image"
                    src={imagem}
                    alt={pokemon.name}
                />

                <p className="pokemon-modal-id">
                    #{String(pokemon.id).padStart(3, "0")}
                </p>

                <h2 className="pokemon-modal-name">
                    {pokemon.name}
                </h2>

                <div className="pokemon-modal-types">
                    {pokemon.types.map((type) => (
                        <span
                            key={type.type.name}
                            className={`type type-${type.type.name}`}
                        >
                            {type.type.name}
                        </span>
                    ))}
                </div>

                <div className="pokemon-modal-info">
                    <p>
                        <strong>Região:</strong> {regiao || "Carregando..."}
                    </p>

                    <p>
                        <strong>Altura:</strong>{" "}
                        {(pokemon.height / 10).toFixed(1)} m
                    </p>

                    <p>
                        <strong>Peso:</strong>{" "}
                        {(pokemon.weight / 10).toFixed(1)} kg
                    </p>
                </div>
            </div>
        </div>
    );
}

export default PokemonModal;
