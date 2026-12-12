import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import MatchCard from './MatchCard';

function MatchesList({ finished }) {
  const [filter, setFilter] = useState('wszystko');
  const status = finished ? 'final' : 'scheduled';
  const url = `https://api.api-ninjas.com/v1/soccermatches?league=epl&team=soccer-liverpool&status=${status}`;
  const { data, loading, error } = useFetch(url);

  // Ustalamy, czy Liverpool jest gospodarzem danego meczu.
  function isLiverpool(team) {
    const name = typeof team === 'string' ? team : (team?.name || team?.slug || team?.id || '');
    return String(name).toLowerCase().includes('liverpool');
  }

  // Filtrujemy mecze, a dopiero później wybieramy 10 z nich.
  const matches = data
    .filter(match => match.status === status)
    .filter(match => {
      if (filter === 'wszystko') return true;
      if (filter === 'dom') return isLiverpool(match.home_team);
      return isLiverpool(match.away_team);
    })
    .sort((a, b) => finished
      ? new Date(b.start_time || b.date) - new Date(a.start_time || a.date)
      : new Date(a.start_time || a.date) - new Date(b.start_time || b.date))
    .slice(0, 10);

  return <section>
    <h2>{finished ? 'Poprzednie mecze' : 'Następne mecze'}</h2>
    <p>Premier League – aktualny sezon</p>
    <div className="match-filters" aria-label="Filtr meczów">
      <button type="button" className={filter === 'wszystko' ? 'selected' : ''}
        onClick={() => setFilter('wszystko')}>Wszystko</button>
      <button type="button" className={filter === 'dom' ? 'selected' : ''}
        onClick={() => setFilter('dom')}>Dom</button>
      <button type="button" className={filter === 'wyjazd' ? 'selected' : ''}
        onClick={() => setFilter('wyjazd')}>Wyjazd</button>
    </div>
    {loading && <p role="status">Ładowanie danych...</p>}
    {!loading && error && <p className="notice" role="alert">{error} Nie można teraz pokazać meczów. Spróbuj ponownie później.</p>}
    {!loading && !error && matches.length === 0 && <p>Brak meczów dla wybranego filtra.</p>}
    <div className="grid">{!loading && !error && matches.map((match, index) =>
      <MatchCard key={match.game_id || index} match={match} finished={finished} />
    )}</div>
  </section>;
}

export default MatchesList;
