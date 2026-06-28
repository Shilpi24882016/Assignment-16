import { useParams, Link } from "react-router-dom";
import { data } from "../data/movies";

function MovieDetails() {
  const { id } = useParams();

  const movie = data.find((movie) => movie.imdbId === id);

  if (!movie) {
    return <h1>Movie Not Found</h1>;
  }

  return (
    <div>
      <img src={movie.imgUrl} alt={movie.title} width="300" />
      <h1>{movie.title}</h1>
      <p>{movie.description}</p>
      <a href={movie.imdbUrl} target="_blank" rel="noreferrer">
        Open IMDb
      </a>

      <br />
      <br />
      <Link to="/movies">Back to Movies</Link>
    </div>
  );
}

export default MovieDetails;
