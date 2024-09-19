import axiosClient from "../resources/betaseries.js";

const clientId = import.meta.env.VUE_APP_CLIENT_ID;
const clientSecret = import.meta.env.VUE_APP_CLIENT_SECRET;
const redirectUri = import.meta.env.VUE_APP_REDIRECT_URI;

const login = () => {
    const url = `/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}`;
    axiosClient.get(url);
}

export const authService = {
    login
}