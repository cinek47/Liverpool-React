import { useRef, useState } from 'react';
function FanForm({ onAdd }) {
  const [nick, setNick] = useState('');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const nickRef = useRef(null);
  const commentRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (nick.trim().length < 2) {
      setError('Nick musi mieć co najmniej 2 znaki.');
      nickRef.current.focus();
      return;
    }
    if (comment.trim().length < 5) {
      setError('Komentarz musi mieć co najmniej 5 znaków.');
      commentRef.current.focus();
      return;
    }
    onAdd({ id: Date.now(), nick: nick.trim(), comment: comment.trim() });
    setNick(''); setComment(''); setError('');
  }

  return <form onSubmit={handleSubmit} className="card form">
    <h2>Dodaj wpis kibica</h2>
    <label htmlFor="nick">Nick</label>
    <input id="nick" ref={nickRef} value={nick} onChange={e => setNick(e.target.value)} />
    <label htmlFor="comment">Komentarz</label>
    <textarea id="comment" ref={commentRef} value={comment} onChange={e => setComment(e.target.value)} />
    {error && <p className="error">{error}</p>}
    <button type="submit">Dodaj wpis</button>
  </form>;
}
export default FanForm;
