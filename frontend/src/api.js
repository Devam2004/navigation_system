import axios from 'axios';
import bundledLocations from './data/locations.json';

// Set REACT_APP_API_URL (e.g. https://your-api.example.com) to load building
// data from the Express/MongoDB backend. Without it — or if the API is
// unreachable — the app uses the building data bundled with the frontend,
// so the deployed site works on its own.
const API_URL = (process.env.REACT_APP_API_URL || '').replace(/\/$/, '');

export async function getLocations() {
  if (API_URL) {
    try {
      const response = await axios.get(`${API_URL}/api/locations`);
      if (Array.isArray(response.data) && response.data.length > 0) {
        return response.data;
      }
    } catch (error) {
      console.warn('API unavailable, using bundled campus data.', error);
    }
  }
  return bundledLocations;
}

export async function getLocation(name) {
  if (API_URL) {
    try {
      const response = await axios.get(`${API_URL}/api/locations/${encodeURIComponent(name)}`);
      if (response.data) return response.data;
    } catch (error) {
      if (error.response?.status !== 404) {
        console.warn('API unavailable, using bundled campus data.', error);
      }
    }
  }
  return bundledLocations.find((loc) => loc.name === name) || null;
}
