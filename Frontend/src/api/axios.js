/*
This file is the new "brain" for all your HTTP requests.
It reads the URL from your .env file.
It automatically includes withCredentials: true, which is essential for sending and receiving the jwt cookie for authentication.
*/

import axios from "axios";

// Get the backend URL from environment variables
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const api = axios.create({
  baseURL: `${BACKEND_URL}/api`, // All requests will be prefixed with /api
  withCredentials: true, // This is CRITICAL for sending cookies
});

export default api;