import { setupCache } from "axios-cache-interceptor";

const { getToken } = require("@/utils/helpers");
const { default: axios } = require("axios");
let apiUrl;
apiUrl = `${process?.env?.NEXT_PUBLIC_API_SERVER}api/`;
axios.defaults.headers.post["Content-Type"] = "application/json";
const publicRequest = setupCache(axios.create({
  baseURL: apiUrl,
}),{
  ttl: 1000 * 60 * 5, // Cache responses for 5 minutes
  interpretHeader: false, // Ignore cache-control headers
});

const privetRequest = setupCache(axios.create({
  baseURL: apiUrl,
}),{
  ttl: 180000, // Cache responses for 30 minutes
  interpretHeader: false, // Ignore cache-control headers
});
//public req config
publicRequest.interceptors.request.use(
  async (config) => {
    if (config.headers === undefined) {
      config.headers = {};
    }
    return config;
  },
  (err) => {
    Promise.reject(err);
  }
);
/* Private request config */
privetRequest.interceptors.request.use(
  async (config) => {
    const token = getToken();
    if (config.headers === undefined) {
      config.headers = {};
    }
    if (token) {
      config.headers["content-type"] = "multipart/form-data";
      config.headers["Authorization"] = "Bearer " + token || "";
    }
    return config;
  },
  (err) => {
    Promise.reject(err);
  }
);
export { publicRequest, privetRequest };
