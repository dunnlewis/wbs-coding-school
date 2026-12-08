// Fetch the first 150 Pokémon from PokéAPI and render them as cards
const LIST_URL = "https://pokeapi.co/api/v2/pokemon?limit=150";
const container = document.getElementById("pokemon-container");

// Helper: fetch a URL and return parsed JSON (throws on HTTP errors)
async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed: ${res.status} (${url})`);
  return res.json();
}

const typeColors = {
  normal: "bg-gray-200 text-gray-800",
  fire: "bg-orange-100 text-orange-800",
  water: "bg-blue-100 text-blue-800",
  electric: "bg-yellow-100 text-yellow-800",
  grass: "bg-green-100 text-green-800",
  ice: "bg-cyan-100 text-cyan-800",
  fighting: "bg-red-100 text-red-800",
  poison: "bg-purple-100 text-purple-800",
  ground: "bg-amber-100 text-amber-800",
  flying: "bg-sky-100 text-sky-800",
  psychic: "bg-pink-100 text-pink-800",
  bug: "bg-lime-100 text-lime-800",
  rock: "bg-stone-200 text-stone-800",
  ghost: "bg-indigo-100 text-indigo-800",
  dragon: "bg-violet-100 text-violet-800",
  dark: "bg-neutral-300 text-neutral-900",
  steel: "bg-slate-200 text-slate-800",
  fairy: "bg-rose-100 text-rose-800",
};
// Useful fields on each Pokémon detail object:
//   pokemon.id                         → 1
//   pokemon.name                       → "bulbasaur"
//   pokemon.sprites.front_default      → small pixel sprite URL
//   pokemon.sprites.other['official-artwork'].front_default → large artwork URL
//   pokemon.types                      → [{ slot: 1, type: { name: "grass" } }, { slot: 2, type: { name: "poison" } }]

// Build one card element for a single Pokémon.
function createPokemonCard(pokemon) {
  const card = document.createElement("div");

  // ...build the card here ${}

  card.innerHTML = `<!-- Card Container -->
  <div class="h-full max-w-sm bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
    
    <!-- Card Image -->
    <img class="w-full h-48 object-contain [image-rendering:pixelated]" src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
    
    <!-- Card Content -->
    <div class="p-6">
      <!-- Category Tag -->

      <div class="flex gap-2 mb-2">
  ${pokemon.types
    .map(
      (t) =>
        `<span class="inline-block ${typeColors[t.type.name] ?? "bg-gray-200 text-gray-800"} text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize">${t.type.name}</span>`,
    )
    .join("")}
    </div>
      <!-- Title -->
      <h2 class="text-xl font-bold text-gray-900 mb-2 capitalize">
        ${pokemon.name}
      </h2>
      
      <!-- Description -->
      <p class=" text-gray-600 text-sm leading-relaxed mb-4" >
      <span class=" capitalize font-bold" > (#${pokemon.id})  ${pokemon.name}</span> is a ${pokemon.types[0].type.name}-type Pokémon. It stands ${pokemon.height / 10} m tall, weighs ${pokemon.weight / 10} kg and has the ability ${pokemon.abilities[0].ability.name}.
      </p>
      
    </div>

  </div>`;
  return card;
}

function renderPokemon(pokemonList) {
  container.innerHTML = "";
  pokemonList.forEach((pokemon) =>
    container.appendChild(createPokemonCard(pokemon)),
  );
}

const getPokemon = async () => {
  try {
    container.innerHTML = '<p class="col-span-full">Loading Pokémon…</p>';

    // 1) The list endpoint only gives { name, url } for each Pokémon
    const list = await getJSON(LIST_URL);

    // 2) Fetch every detail URL
    const pokemonList = [];
    for (const p of list.results) {
      pokemonList.push(await getJSON(p.url));
    }

    renderPokemon(pokemonList);
  } catch (error) {
    console.error(error);
    container.innerHTML = `<p class="col-span-full text-red-600">Could not load Pokémon: ${error.message}</p>`;
  }
};

getPokemon();
