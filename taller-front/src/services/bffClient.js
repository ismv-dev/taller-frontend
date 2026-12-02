import axios from 'axios';

const bffApi = axios.create({
  baseURL: import.meta.env.VITE_BFF_URL || 'http://localhost:3000',
  timeout: 10000,
});

export async function fetchSismos() {
  const { data } = await bffApi.get('/api/sismos');
  return data;
}
