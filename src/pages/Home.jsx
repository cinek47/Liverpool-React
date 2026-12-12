import { useState } from 'react';
import FanForm from '../components/FanForm';
function Home() {
  // Rodzic przechowuje wpisy, a FanForm przekazuje mu nowe dane.
  const [posts, setPosts] = useState(() => {
    try { const stored = JSON.parse(localStorage.getItem('fanPosts')); return Array.isArray(stored) ? stored : []; }
    catch { return []; }
  });
  const [info, setInfo] = useState('');

  function addPost(post) {
    const updated = [post, ...posts];
    setPosts(updated);
    try { localStorage.setItem('fanPosts', JSON.stringify(updated)); }
    catch { setInfo('Nie można zapisać wpisu w localStorage.'); }

    // Testowy POST, dane i tak pozostają zapisane lokalnie.
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: post.nick, body: post.comment, userId: 1 })
    }).catch(() => setInfo('Wpis jest zapisany lokalnie. POST się nie udał.'));
  }

  return <section>
    <h2>Witaj na stronie Liverpool FC!</h2>
    <article className="club-description">
      Liverpool Football Club to angielski zawodowy klub piłkarski, który obecnie występuje w Premier League – najwyższej klasie rozgrywkowej w angielskim systemie ligowym. Klub został założony w 1892 roku pod nazwą Everton Athletic. Niedługo później, ze względu na kwestie prawne dotyczące nazwy, zmieniono ją na Liverpool FC. Rok później zespół został przyjęty do Football League jako Liverpool Football Club. </article>
    <article className="club-description">
      Liverpool jest najbardziej utytułowanym klubem w historii angielskiej piłki nożnej. Na swoim koncie ma – wspólnie z innym klubem – rekordowe dwadzieścia tytułów mistrzowskich, osiem Pucharów Anglii (FA Cup) oraz rekordowe dziesięć Pucharów Ligi (EFL Cup). Liverpool jest również najbardziej utytułowanym angielskim klubem w europejskich rozgrywkach, mając na koncie sześć Pucharów Europy oraz trzy Puchary UEFA. Obecnie zajmuje czwarte miejsce wśród najbardziej utytułowanych klubów w Europie oraz siódme pod względem liczby zdobytych międzynarodowych trofeów.
    </article>
    <article className="club-description">
      W historii klubu zapisały się dwie tragedie: katastrofa na stadionie Heysel w 1985 roku, w wyniku której zginęło 39 kibiców Juventusu, oraz tragedia na stadionie Hillsborough, gdzie śmierć poniosło 97 kibiców Liverpoolu.
      Hymnem klubu jest utwór „You'll Never Walk Alone”. Fraza ta widnieje na bramie Shankly’ego (Shankly Gates) oraz w herbie klubu.
    </article>
    <FanForm onAdd={addPost} />
    {info && <p className="notice">{info}</p>}
    <h2>Wpisy kibiców</h2>
    {posts.length === 0 && <p>Brak wpisów. Dodaj pierwszy!</p>}
    <div className="grid">{posts.map(post => <article className="card" key={post.id}>
      <h3>{post.nick}</h3><p>{post.comment}</p>
    </article>)}</div>
  </section>;
}
export default Home;
