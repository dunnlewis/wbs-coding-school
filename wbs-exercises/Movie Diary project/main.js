// Movie Diary

// Level 1: Name our favourites are saved under in localStorage
const STORAGE_KEY = "favourites";

// ---------- TMDB ----------
// Level 2: Ask TMDB for a list of films; returns [] if something goes wrong
async function fetchMovies(path) {
  try {
    const res = await fetch(`https://api.themoviedb.org/3${path}`, {
      headers: { Authorization: `Bearer ${TMDB_TOKEN}` },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { results, page, total_pages } = await res.json();
    console.log(
      results.length ? `Page ${page} of ${total_pages}` : "No films found.",
    );
    return results.map(toMovie);
  } catch (error) {
    console.error("Could not load films:", error.message);
    return [];
  }
}

// Level 3: Keep only the fields we need from each TMDB film
function toMovie(m) {
  return {
    id: m.id,
    title: m.title,
    year: m.release_date?.slice(0, 4) || "",
    rating: m.vote_average,
    overview: m.overview,
    image: m.poster_path
      ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
      : "",
  };
}

// Level 4: Popular films, 20 per page; TMDB stops at page 500.
const getPopular = (page = 1) => fetchMovies(`/movie/popular?page=${page}`);

// Level 4: Search films by title
async function searchMovies(query = "", page = 1) {
  if (!query.trim()) {
    console.log("Type something to search for.");
    return [];
  }
  return fetchMovies(
    `/search/movie?query=${encodeURIComponent(query.trim())}&page=${page}`,
  );
}

// ---------- Journal (localStorage) ----------
// Level 5: Read, save and check the list
const getFavourites = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
const saveFavourites = (list) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
const isFavourite = (id) => getFavourites().some((m) => m.id === id);

// Level 6: Adds the film, or removes it (and its note) if already saved. Returns true if now saved.
function toggleFavourite(movie) {
  if (isFavourite(movie.id)) {
    deleteFavourite(movie.id);
    return false;
  }
  saveFavourites([...getFavourites(), { ...movie, note: "" }]);
  return true;
}

// Level 7: Add or change the note on a saved film
function setNote(id, note) {
  if (!isFavourite(id)) {
    console.log("That film is not in your journal.");
    return;
  }
  saveFavourites(
    getFavourites().map((m) => (m.id === id ? { ...m, note } : m)),
  );
}

// Level 7: Remove a film from the journal
function deleteFavourite(id) {
  saveFavourites(getFavourites().filter((m) => m.id !== id));
}

// ---------- Console helpers ----------
// Level 8: Print films as a table
const show = (movies) =>
  console.table(
    movies.map(({ id, title, year, rating, note }) => ({
      id,
      title,
      year,
      rating,
      favourite: isFavourite(id),
      note,
    })),
  );

getPopular().then(show); // popular films on load
