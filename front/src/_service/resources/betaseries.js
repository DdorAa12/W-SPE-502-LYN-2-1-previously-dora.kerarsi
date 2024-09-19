import axios from "axios";
import headers from "./headers";
const clientId = import.meta.env.VITE_CLIENT_ID;

const axiosClient = axios.create({
    baseURL: `https://api.betaseries.com`,
    headers: { 'X-BetaSeries-Key': clientId }

})


axiosClient.interceptors.request.use((config) => {
    const token = JSON.parse(localStorage.getItem('userData')).token

    if (token) config.headers['X-BetaSeries-Token'] = token

    return config
})

export default axiosClient;