const positions = { G: 'Bramkarz', D: 'Obrońca', M: 'Pomocnik', F: 'Napastnik' };
function PlayerCard({ player }) {
  return <article className="card">
    <h3>{player.name}</h3>
    <p>Pozycja: {positions[player.position] || 'Brak danych'}</p>
    <p>Numer: {player.jersey_number ?? 'Brak danych'}</p>
    <p>Narodowość: {player.nationality || 'Brak danych'}</p>
  </article>;
}
export default PlayerCard;
