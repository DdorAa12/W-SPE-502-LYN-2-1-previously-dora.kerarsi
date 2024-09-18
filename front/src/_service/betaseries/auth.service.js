import axiosClient from "../resources/betaseries.js";

const clientId = process.env.VUE_APP_CLIENT_ID;
const clientSecret = process.env.VUE_APP_CLIENT_SECRET;
const redirectUri = process.env.VUE_APP_REDIRECT_URI;

const login = () => {
    const url = `/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}`;
    axiosClient.get(url);
}

export const authService = {
    login
}