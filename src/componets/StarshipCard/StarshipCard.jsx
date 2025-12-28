import "./starshipCard.css";
import { Link } from "react-router-dom";

const getIdFromUrl = (url) => {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1];
};

const StarshipCard = ({ ship }) => {
  const id = getIdFromUrl(ship.url);

  return (
    <Link to={`/starships/${id}`} className="card-link">
      <div className="starship-card">
        <h3 className="starship-name">{ship.name}</h3>
        <p className="starship-line">
          <span className="label">Model:</span> {ship.model}
        </p>
        <p className="starship-line">
          <span className="label">Maks. hız:</span>{" "}
          {ship.max_atmosphering_speed}
        </p>
      </div>
    </Link>
  );
};

export default StarshipCard;
