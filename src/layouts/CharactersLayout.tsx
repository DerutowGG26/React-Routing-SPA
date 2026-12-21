import { Link, Outlet, useLoaderData, useLocation, useNavigation, useParams } from 'react-router';
import type { charactersLoader } from '../router';

export function CharactersLayout() {
  const data = useLoaderData<typeof charactersLoader>();
  const location = useLocation();
  const navigation = useNavigation();
  const { id } = useParams();
  const isLoading = navigation.state === 'loading';

  return (
    <section className="characters-layout">
      <h1>Characters catalog</h1>
      {isLoading && <output>Loading...</output>}
      <div className="characters-content">
        <ul className="characters-list">
          {data.results.map((character) => {
            const isSelected = id === String(character.id);
            return (
              <li
                key={character.id}
                className={isSelected ? 'character-item active' : 'character-item'}
              >
                <Link
                  to={`/characters/${character.id}${location.search}`}
                  aria-current={isSelected ? 'page' : undefined}
                  className="character-link"
                >
                  <img src={character.image} alt={character.name} />
                  <div>
                    <span className="character-name">{character.name}</span>
                    <span className="character-meta">
                      {character.status} · {character.species}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="details-panel" aria-busy={isLoading}>
          <Outlet />
        </div>
      </div>
    </section>
  );
}
