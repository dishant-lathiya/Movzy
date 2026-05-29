import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000", // backend port same hoy joiye
});

export default API;
