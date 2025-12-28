import "./StarshipDetail.css";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchStarshipById } from "../../helpers/API/starshipsAPI";

const StarshipDetailPage = () => {
  const { id } = useParams();
  const [ship, setShip] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchShip = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetchStarshipById(id);
        setShip(res.data);
      } catch (err) {
        console.error(err);
        setError("Yıldız gemisi bilgisi alınırken bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    };

    fetchShip();
  }, [id]);

  if (loading) return <p className="info-text">Yükleniyor...</p>;
  if (error) return <p className="error-text">{error}</p>;
  if (!ship) return null;

  return (
    <>
      <Link to="/" className="back-btn">
        ← Ana sayfaya dön
      </Link>

      <div className="detail-page">
        <h1 className="detail-title">{ship.name}</h1>

        <p>
          <span className="detail-label">Model:</span> {ship.model}
        </p>
        <p>
          <span className="detail-label">Yolcu sayısı:</span> {ship.passengers}
        </p>
        <p>
          <span className="detail-label">Maks. atmosfer hızı:</span>{" "}
          {ship.max_atmosphering_speed}
        </p>
        <p>
          <span className="detail-label">Üretici:</span> {ship.manufacturer}
        </p>
        <p>
          <span className="detail-label">Mürettebat:</span> {ship.crew}
        </p>
        <p>
          <span className="detail-label">Kargo kapasitesi:</span>{" "}
          {ship.cargo_capacity}
        </p>
      </div>
    </>
  );
};

export default StarshipDetailPage;
