// Schedule a fetch to the PokéAPI every second, for the original 150 Pokémon.

const BASE_URL = "https://pokeapi.co/api/v2/pokemon/";
const MAX_POKEMON = 150;

let counter = 1;

// Fetch one Pokémon by ID and log { name, id }
const fetchPokemon = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}${id}`);
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    const data = await res.json();
    //console.log(data);
    console.log({ name: data.name, id: data.id });
  } catch (err) {
    console.error(`Pokémon #${id}:`, err.message);
  }
};

const intervalId = setInterval(() => {
  if (counter <= 15) {
    fetchPokemon(counter);
    counter++;
  } else {
    clearInterval(intervalId);
  }
}, 1000);
