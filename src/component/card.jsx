const Card = ({ moviedata }) => {
  const { Poster, Title, imdbID } = moviedata;
  console.log("Card component data:", moviedata); 

  return (
    <div className="container">
      <div className="main-container">
        <div className="poster-container">
          {Poster ? (
            <img src={Poster} alt={`Poster of ${Title}`} width="200" />
          ) : (
            <p>Poster not available</p>
          )}
        </div>
        <div className="ticket-container">
          <div className="ticket-content">
            <a href={`/movie/${imdbID}`}>
              <button type="button">Watch now</button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
