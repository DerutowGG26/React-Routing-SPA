import { Link, useLoaderData, useLocation } from 'react-router';
import type { characterDetailsLoader } from '../router';

export function CharacterDetailsPage() {
  const character = useLoaderData<typeof characterDetailsLoader>();
  const location = useLocation();

  return (
    <section>
      <div className="details-header">
        <h2>Details</h2>
        <Link to={`/characters${location.search}`} className="close-button">
          Close
        </Link>
      </div>
      <h3>{character.name}</h3>
      <img src={character.image} alt={character.name} />
      <ul>
        <li>Status: {character.status}</li>
        <li>Species: {character.species}</li>
        <li>Gender: {character.gender}</li>
        <li>Origin: {character.origin.name}</li>
        <li>Location: {character.location.name}</li>
      </ul>
    </section>
  );
}
