import axiosClient from "../resources/betaseries.js";
const clientId = import.meta.env.VITE_CLIENT_ID;
const clientSecret = import.meta.env.VITE_CLIENT_SECRET;
const redirectUri = import.meta.env.VITE_REDIRECT_URI;
const login = () => {

    console.log('login service .env :', clientId, redirectUri)
    console.log(import.meta.env);

    const url = `https://www.betaseries.com/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}`;
    console.log("auth url : ", url);
    return url

}

const UserData = async (code) => {
    const options = { method: 'POST', headers: { 'X-BetaSeries-Key': clientId } };
    const url = `https://api.betaseries.com/members/access_token?client_id=${clientId}&client_secret=${clientSecret}&redirect_uri=${encodeURIComponent(redirectUri)}&code=${code}`;
    const response = await fetch(url, options)
        .then(response => response.json())
        .then(response => response)
        .catch(err => console.error(err));
    return response
}

export const authService = {
    login,
    UserData,
}