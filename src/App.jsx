import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import StarshipListPage from "./pages/StarshipListPage/StarshipListPage";
import StarshipDetailPage from "./pages/StarshipDetailPage/StarshipDetailPage";

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<StarshipListPage />} />
        <Route path="/starships/:id" element={<StarshipDetailPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
