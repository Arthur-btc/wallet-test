import axios from "axios";

const baseURL = "http://192.168.15.6:3000";

export const api = axios.create({
  baseURL,
});

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

api.interceptors.request.use(async (config) => {
  await delay(1000); // 1 seconde delay
  return config;
});