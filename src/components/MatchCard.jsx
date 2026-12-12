// Ta sama karta działa na dwóch stronach meczowych.
function MatchCard({ match, finished }) {
  const home = match.home_team?.name || 'Nieznany klub';
  const away = match.away_team?.name || 'Nieznany klub';
  const date = match.start_time || match.date;
  const formattedDate = date && !Number.isNaN(new Date(date).getTime())
    ? new Date(date).toLocaleString('pl-PL') : 'Brak daty';

  return <article className="card">
    <h3>{home} – {away}</h3>
    <p>Data: {formattedDate}</p>
    {finished && <p><strong>Wynik: {match.home_score ?? '?'} : {match.away_score ?? '?'}</strong></p>}
    <p>Rozgrywki: Premier League</p>
  </article>;
}
export default MatchCard;
