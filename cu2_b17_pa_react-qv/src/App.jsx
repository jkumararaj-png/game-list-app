import React, { useState, useEffect, useCallback } from "react";
/*
  INSTRUCTION:
  - import fetchGames, fetchGenres, fetchPlatforms, fetchYears, and API_URL from the utils/api.js file
*/
import {
  fetchGames,
  fetchGenres,
  fetchPlatforms,
  fetchYears,
  API_URL,
} from "./utils/api.js";

function App() {
  /*
  INSTRUCTIONS:
  - use useState to store the data for the games, genres, platforms, and years
  - use useState to store the data for the genre, platform, year, search, and sort
  */
  const [games, setGames] = useState([]);
  const [genres, setGenres] = useState([]);
  const [platforms, setPlatforms] = useState([]);
  const [years, setYears] = useState([]);

  const [genre, setGenre] = useState("");
  const [platform, setPlatform] = useState("");
  const [year, setYear] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the games using the fetchGames function
  - use useEffect to fetch the data for the genres using the fetchGenres function
  - use useEffect to fetch the data for the platforms using the fetchPlatforms function
  - use useEffect to fetch the data for the years using the fetchYears function
  */

  const loadGames = useCallback(async () => {
    const params = { search, genre, platform, year, sort };
    const data = await fetchGames(params);
    setGames(data);
  }, [search, genre, platform, year, sort]);

  useEffect(() => {
    loadGames();
  }, [loadGames]);

  useEffect(() => {
    Promise.all([fetchGenres(), fetchPlatforms(), fetchYears()]).then(
      ([genreData, platformData, yearData]) => {
        setGenres(genreData);
        setPlatforms(platformData);
        setYears(yearData);
      },
    );

    loadGames();
  }, []);

  return (
    <div className="app">
      <h1>Video Games</h1>
      {/*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by genre
      - Add a selector for filtering by platform
      - Add a selector for filtering by year
      - Add a selector for sorting
      */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>

        <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
          <option value="">All Platforms</option>
          {platforms.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>

        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="">All Years</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="title">Title (A–Z)</option>
          <option value="year">Year</option>
        </select>
      </div>
      {/*
      INSTRUCTIONS:
      - Display the games in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each game, display the following information in the card:
        - Game image (use API_URL + game.image as the src)
        - Game genre
        - Game title
        - Game platform
        - Game year
      - If no games are found, display a message saying "No games found"
      */}
      <div className="card-container">
        {games.length > 0 ? (
          games.map((game) => (
            <div className="card" key={game.title}>
              <img
                className="card-image"
                src={`${API_URL}${game.image}`}
                alt={game.title}
              />
              <p className="card-genre">{game.genre}</p>
              <h5 className="card-title">{game.title}</h5>
              <p className="card-platform">{game.platform}</p>
              <small className="card-year">{game.year}</small>
            </div>
          ))
        ) : (
          <p>No games found.</p>
        )}
      </div>
    </div>
  );
}

export default App;
