import {
  Form,
  Link,
  Outlet,
  useLoaderData,
  useLocation,
  useNavigation,
  useParams,
} from 'react-router';
import type { charactersLoader } from '../router';
import { Pagination } from '../components/Pagination/Pagination';

interface CharacterListItem {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
}

interface CharacterListProps {
  characters: CharacterListItem[];
  selectedId: string | undefined;
  search: string;
}

function CharacterSearchForm({ search }: { search: string }) {
  return (
    <Form method="get" action="/characters" className="search-form">
      <input type="hidden" name="page" value="1" />

      <input
        key={search}
        type="search"
        name="search"
        defaultValue={search}
        placeholder="Search characters..."
        aria-label="Search characters"
      />

      <button type="submit">Search</button>
    </Form>
  );
}

function CharacterList({ characters, selectedId, search }: CharacterListProps) {
  return (
    <ul className="characters-list">
      {characters.map((character) => {
        const isSelected = selectedId === String(character.id);

        return (
          <li
            key={character.id}
            className={isSelected ? 'character-item active' : 'character-item'}
          >
            <Link
              to={`/characters/${character.id}${search}`}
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
  );
}

export function CharactersLayout() {
  const data = useLoaderData<typeof charactersLoader>();
  const location = useLocation();
  const navigation = useNavigation();
  const { id } = useParams();

  const isLoading = navigation.state === 'loading';
  const searchParams = new URLSearchParams(location.search);
  const search = searchParams.get('search') ?? '';
  const currentPage = Number(searchParams.get('page') ?? '1');

  return (
    <section className="characters-layout">
      <h1>Characters catalog</h1>

      <CharacterSearchForm search={search} />

      {isLoading && <output>Loading...</output>}

      <div className="characters-content">
        <CharacterList characters={data.results} selectedId={id} search={location.search} />

        <div className="details-panel" aria-busy={isLoading}>
          <Outlet />
        </div>
      </div>

      <Pagination currentPage={currentPage} totalPages={data.info.pages} />
    </section>
  );
}
