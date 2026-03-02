import axios from "axios";

const api = axios.create({
  baseURL: 'http://localhost:8005/api/', // change if your backend is hosted elsewhere
});

export default api;