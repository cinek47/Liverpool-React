function SearchBox({ value, onChange }) {
  return <div className="search-box">
    <input placeholder="Szukaj piłkarza..." aria-label="Szukaj piłkarza"
      value={value} onChange={e => onChange(e.target.value)} />
  </div>;
}
export default SearchBox;
