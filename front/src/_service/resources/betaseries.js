import axios from "axios";
import headers from "./headers";

const axiosClient = axios.create({
    baseURL: `https://api.betaseries.com`,
    headers
})

/*
axiosClient.interceptors.request.use((config) => {
    const token = JSON.parse(localStorage.getItem('token'))
    config.headers.Authorization = `Bearer ${token}`
    return config
})
 */

export default axiosClient;