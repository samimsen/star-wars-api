// src/api/starshipsApi.js
import axios from "axios";

const BASE_URL = "https://swapi.dev/api/starships/";

// Liste (search veya url ile)
export const fetchStarshipsApi = (queryOrUrl) => {
  const url =
    typeof queryOrUrl === "string" && queryOrUrl.startsWith("http")
      ? queryOrUrl // next url (page=2 vs.)
      : queryOrUrl // searchQuery varsa
      ? `${BASE_URL}?search=${queryOrUrl}`
      : BASE_URL; // hiçbir şey yoksa ilk sayfa

  return axios.get(url);
};

// Tek gemi
export const fetchStarshipById = (id) => {
  return axios.get(`${BASE_URL}${id}/`);
};
