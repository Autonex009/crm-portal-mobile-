// Axios instance for the CRM backend. Base URL comes from env; interceptors
// are stubbed for now (auth token injection + error normalization go here).

import axios from 'axios';

const baseURL = process.env.EXPO_PUBLIC_API_URL ?? 'https://api.example.com';

export const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Placeholder request interceptor — attach auth token here once auth exists.
apiClient.interceptors.request.use((config) => config);

// Placeholder response interceptor — normalize errors here.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
);
