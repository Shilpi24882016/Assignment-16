import { data } from "../data/movies";
import { Link, useNavigate } from "react-router-dom";

function Movies() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");

    navigate("/login");
  };

  return (
    <div>
      <h1>Movies Page</h1>

      <button onClick={handleLogout}>Logout</button>

      <hr />

      {data.map((movie) => (
        <div key={movie.imdbId}>
          <img src={movie.imgUrl} alt={movie.title} width="200" />

          <h2>{movie.title}</h2>

          <p>{movie.description}</p>

          <Link to={`/movies/${movie.imdbId}`}>View Details</Link>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Movies;
