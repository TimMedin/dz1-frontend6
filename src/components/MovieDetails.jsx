import { Outlet, useParams, NavLink } from 'react-router-dom';

export const MovieDetails = () => {
  const { movieId } = useParams();

  return (
    <div>
      <h1>Movie Details for ID: {movieId}</h1>
      <nav>
        <NavLink to="cast">Cast</NavLink> |{' '}
        <NavLink to="reviews">Reviews</NavLink>
      </nav>
      <Outlet />
    </div>
  );
};
