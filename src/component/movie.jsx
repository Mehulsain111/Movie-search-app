import { useEffect, useState } from "react";
import axios from "axios";
import Card from "./Card"; // Importing Card component with default import

export const Movie = ({ imdbID }) => {
  const [data, setData] = useState(null);
  const api = `https://www.omdbapi.com/?i=${imdbID}&apikey=d267d5ea`;


  const getMovieData = async () => {
    try {
      const res = await axios.get(api); 
      console.log("API response:", res.data); 
      setData(res.data);    
    } catch (error) {
      console.log(
        "Error fetching data:",
        error.response ? error.response.data : error.message
      );
    }
  };

  useEffect(() => {
    if (imdbID) {
      console.log("Fetching data for IMDB ID:", imdbID); // Log IMDb ID
      getMovieData(); // Fetch movie data only if imdbID is available
    }
  }, [imdbID]); // Trigger when imdbID changes

  // Loading state
  if (!data) {
    return <div>Loading...</div>;
  }

  // Display the poster of the movie along with the Card component
  return (
    <div>
      <h2>Movie Information</h2>
      <div>
        {data.Poster ? (
          <img src={data.Poster} alt={`Poster of ${data.Title}`} width="200" />
        ) : (
          <p>Poster not available</p>
        )}
        <h3>{data.Title}</h3>
        <p>IMDB ID: {data.imdbID}</p>
      </div>
      {/* Pass the movie data to the Card component */}
      <Card key={data.imdbID} moviedata={data} />
    </div>
  );
};
