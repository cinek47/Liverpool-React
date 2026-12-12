import { Link, useRouteError } from 'react-router-dom';

function ErrorElement() {
  const error = useRouteError();
  return <main className="container">
    <h1>Nie udało się wyświetlić strony</h1>
    <p className="notice">{error?.message || 'Wystąpił nieoczekiwany błąd.'}</p>
    <Link to="/">Wróć na główną</Link>
  </main>;
}
export default ErrorElement;
