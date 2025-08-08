import axios from "axios";

const API = axios.create({
  baseURL: "/", // placeholder if you add a real backend change it
  // You can add interceptors here if you implement real JWT flow.
});

export default API;
