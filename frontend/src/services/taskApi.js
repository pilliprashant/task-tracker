import axios from "axios";

const API = axios.create({
  baseURL: "https://task-tracker-production-c88b.up.railway.app/api/tasks",
});

export default API;