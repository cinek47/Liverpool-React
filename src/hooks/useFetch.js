import { useState, useEffect } from 'react';

// Własny hook: pobiera tablicę danych z API Ninjas.
function useFetch(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    let active = true;

    setLoading(true);
    setError('');

    fetch(url, {
      headers: { 'X-Api-Key': '79nNuqysGzTn5awowjvjoZQENQg3zOZ9XNoyydoq' },
      signal: controller.signal
    })
      .then(response => {
        if (!response.ok) throw new Error('Błąd API: ' + response.status);
        return response.json();
      })
      .then(result => {
        if (!Array.isArray(result)) throw new Error('API nie zwróciło listy danych.');
        if (active) setData(result);
      })
      .catch(err => {
        if (active) {
          setData([]);
          setError(err.name === 'AbortError' ? 'API nie odpowiedziało w ciągu 10 sekund.' : err.message);
        }
      })
      .finally(() => {
        clearTimeout(timer);
        if (active) setLoading(false);
      });

    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
