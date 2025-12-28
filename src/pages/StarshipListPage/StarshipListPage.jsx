import "./starshipListPage.css";
import { useEffect, useState } from "react";
import { fetchStarshipsApi } from "../../helpers/API/starshipsAPI.js";
import SearchBar from "../../componets/SearchBar/SearchBar.jsx";
import StarshipCard from "../../componets/StarshipCard/StarshipCard.jsx";

const StarshipListPage = () => {
  const [starships, setStarships] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [nextUrl, setNextUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchStarships = async (queryOrUrl, append = false) => {
    setLoading(true);
    setError("");

    try {
      const res = await fetchStarshipsApi(queryOrUrl);
      const newShips = res.data.results;

      setStarships((prev) => (append ? [...prev, ...newShips] : newShips));
      setNextUrl(res.data.next);
    } catch (err) {
      console.error(err);
      setError("Yıldız gemileri alınırken bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStarships(searchQuery);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput.trim());
  };

  const handleLoadMore = () => {
    if (nextUrl) {
      fetchStarships(nextUrl, true);
    }
  };

  return (
    <>
      <h1 className="app-title">Star Wars Yıldız Gemileri</h1>

      <SearchBar
        value={searchInput}
        onChange={setSearchInput}
        onSubmit={handleSearchSubmit}
      />

      {loading && <p className="info-text">Yükleniyor...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="starship-grid">
        {starships.map((ship) => (
          <StarshipCard key={ship.url} ship={ship} />
        ))}
      </div>

      {nextUrl && !loading && (
        <button className="btn load-more-btn" onClick={handleLoadMore}>
          Daha Fazla
        </button>
      )}

      {!loading && !nextUrl && starships.length > 0 && (
        <p className="info-text">Yüklenecek başka gemi yok.</p>
      )}
    </>
  );
};

export default StarshipListPage;
