import axios from 'axios';

// Create a pre-configured instance of axios
const api = axios.create({
  // Point this to your backend's URL and port
  
  baseURL: 'http://localhost:8081/api/auth'
});

export default api;