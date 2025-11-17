import axios from "axios";

const API = "http://127.0.0.1:5000/";

export const fetchComments = () => axios.get(`${API}/comments`);
export const hideRedFlags = () => axios.post(`${API}/hide-red-flags`);
