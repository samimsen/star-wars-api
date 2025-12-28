import "./searchBar.css";

const SearchBar = ({ value, onChange, onSubmit }) => {
  return (
    <form className="search-form" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="İsme veya modele göre ara..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="search-input"
      />
      <button type="submit" className="btn">
        Ara
      </button>
    </form>
  );
};

export default SearchBar;
