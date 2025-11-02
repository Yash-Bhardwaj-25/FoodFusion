import axios from "axios";

const api = axios.create({
  baseURL: "https://foodfusion-backend-xwje.onrender.com", // your backend base URL
});

export default api;
