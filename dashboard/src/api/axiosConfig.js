import axios from "axios";

axios.interceptors.request.use(
  (config) => {
    try {
      const raw = localStorage.getItem("user");
      if (raw) {
        const token = JSON.parse(raw);
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
    } catch (e) {
      // ignore invalid stored user
    }
    return config;
  },
  (err) => Promise.reject(err)
);
