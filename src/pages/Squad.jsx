import { useState } from 'react';
import SearchBox from '../components/SearchBox';
import PlayerCard from '../components/PlayerCard';
import useFetch from '../hooks/useFetch';
function Squad() {
  const [search, setSearch] = useState('');
  const { data, loading, error } = useFetch('https://api.api-ninjas.com/v1/soccerplayers?league=epl&team=Liverpool');
  const players = data.filter(player => player.name?.toLowerCase().includes(search.toLowerCase()));

  return <section>
    <h2>Skład Liverpool FC</h2>
    <SearchBox value={search} onChange={setSearch} />
    {loading && <p>Ładowanie danych...</p>}
    {!loading && error && <p className="notice">{error}. Spróbuj ponownie później.</p>}
    {!loading && !error && players.length === 0 && <p>Brak zawodników pasujących do wyszukiwania.</p>}
    <div className="grid">{!loading && players.map(player => <PlayerCard key={player.player_id} player={player} />)}</div>
  </section>;
}
export default Squad;
