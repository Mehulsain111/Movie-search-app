import { useState } from "react";
import { Movie } from "./component/movie";
import "./App.css";
import axios from "axios";
function App() {
  const [movieName, setMovieName] = useState(""); // State for the movie input
  const [imdbID, setImdbID] = useState(""); // State for the imdbID

  const handleSearch = async (e) => {
    e.preventDefault();
    if (movieName.trim()) {
      try {
        const response = await axios.get(
          `https://www.omdbapi.com/?t=${movieName}&apikey=d267d5ea`
        );
        if (response.data.Response === "True") {
          setImdbID(response.data.imdbID); // Set IMDb ID from API response
        } else {
          alert("Movie not found!");
        }
      } catch (error) {
        console.error("Error searching for movie:", error);
      }
    }
  };

  return (
    <div>
      <div className="container text-center">
        <h1 className="fw-bolder text-danger">Search Movie</h1>
        <form className="p-2" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Enter movie name"
            value={movieName}
            onChange={(e) => setMovieName(e.target.value)}
            className="border-none outline-none border-rounded inputbox p-1"
          />
          <button type="submit" className="px-2 py-1">
            Search
          </button>
        </form>
        {imdbID && <Movie imdbID={imdbID} />}
      </div>
    </div>
  );
}

export default App;
