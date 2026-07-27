const searchInput = document.getElementById("pokemon-search-input");
const searchButton = document.getElementById("search-button");

const pokemonImage = document.getElementById("pokemon-image");
const pokemonName = document.getElementById("pokemon-name");
const pokemonId = document.getElementById("pokemon-id");
const pokemonTypes = document.getElementById("pokemon-types");
const pokemonHeight = document.getElementById("pokemon-height");
const pokemonWeight = document.getElementById("pokemon-weight");
const pokemonBaseExp = document.getElementById("pokemon-base-exp");
const pokemonAbilities = document.getElementById("pokemon-abilities");

async function fetchPokemon(name) {
    if (!name.trim()) {
        alert("Please enter a Pokémon name.");
        return;
    }

    try {
        pokemonName.textContent = "Loading...";
        pokemonImage.style.opacity = "0.5";

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);

        if (!response.ok) {
            throw new Error("Pokémon not found.");
        }

        const data = await response.json();

        // Update image
        pokemonImage.src = data.sprites.other["official-artwork"].front_default || 
                           data.sprites.front_default;
        pokemonImage.alt = data.name;
        pokemonImage.style.opacity = "1";

        // Update name
        pokemonName.textContent = data.name.charAt(0).toUpperCase() + data.name.slice(1);

        // Update ID
        pokemonId.textContent = `#${String(data.id).padStart(4, '0')}`;

        // Update height and weight
        pokemonHeight.textContent = `${(data.height / 10).toFixed(1)} m`;
        pokemonWeight.textContent = `${(data.weight / 10).toFixed(1)} kg`;

        // Update base experience
        pokemonBaseExp.textContent = data.base_experience || "N/A";

        // Update abilities
        pokemonAbilities.textContent = data.abilities
            .map(item => item.ability.name.charAt(0).toUpperCase() + item.ability.name.slice(1))
            .join(", ");

        // Update types
        pokemonTypes.innerHTML = "";
        data.types.forEach(type => {
            const typeName = type.type.name;
            const displayName = typeName.charAt(0).toUpperCase() + typeName.slice(1);
            pokemonTypes.innerHTML += `
                <span class="type-badge ${typeName}">
                    ${displayName}
                </span>
            `;
        });

    } catch (error) {
        alert(error.message);
        resetToError();
    }
}

function resetToError() {
    pokemonImage.src = "";
    pokemonImage.style.opacity = "1";
    pokemonName.textContent = "Not Found";
    pokemonId.textContent = "#????";
    pokemonHeight.textContent = "--";
    pokemonWeight.textContent = "--";
    pokemonBaseExp.textContent = "--";
    pokemonAbilities.textContent = "--";
    pokemonTypes.innerHTML = `<span class="type-badge">Unknown</span>`;
}

// Event listeners
searchButton.addEventListener("click", () => {
    fetchPokemon(searchInput.value);
});

searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        fetchPokemon(searchInput.value);
    }
});

