import axiosClient from "../resources/betaseries.js";
const clientId = import.meta.env.VITE_CLIENT_ID;
const clientSecret = import.meta.env.VITE_CLIENT_SECRET;
const redirectUri = import.meta.env.VITE_REDIRECT_URI;
const getSeries = () => axiosClient.get(`/shows/random?nb=1&summary=false&locale=fr`).then((response) => response.data);

const getAllSeries = () => axiosClient.get(`/shows/list?locale=fr`).then((response) => response.data);


const addSeriesToMember = async (idShow, userTocken) => {
    const options = {
        method: 'POST',
        headers: { 'X-BetaSeries-Key': clientId, 'X-BetaSeries-Token': userTocken }
    };

    const response = await fetch(`https://api.betaseries.com/shows/show?id=${idShow}`, options)
        .then(response => response.json())
        .then(response => response)
        .catch(err => console.error(err));
    console.log('addShow to Members servioces , ', response)
    return response
}

const delSeriesToMember = async (idShow, userTocken) => {
    const options = {
        method: 'DELETE',
        headers: { 'X-BetaSeries-Key': clientId, 'X-BetaSeries-Token': userTocken }
    };

    const response = await fetch(`https://api.betaseries.com/shows/show?id=${idShow}`, options)
        .then(response => response.json())
        .then(response => response)
        .catch(err => console.error(err));
    console.log('del Show to Members services , ', response)
    return response
}

const getEpisodes = async (idShow, idS) => {
    const options = {
        method: 'GET',
        headers: { 'X-BetaSeries-Key': clientId }
    };


    const rep = await fetch(`https://api.betaseries.com/shows/episodes?id=${idShow}&season=${idS}`, options)
        .then(response => response.json())
        .then(response => response)
        .catch(err => console.error(err));
    return rep

}

const getTrendsSeries = () => axiosClient.get(`/shows/random?nb=5&summary=false&locale=fr`).then((response) => response.data);

const getRecSeries = () => axiosClient.get('/shows/recommendations').then((response) => response.data)

const getSeriesFavById = (uid) => axiosClient.get(`/shows/member?id=${uid}`).then((response) => response.data)


export const seriesService = {
    getSeries,
    getAllSeries,
    getTrendsSeries,
    addSeriesToMember,
    delSeriesToMember,
    getRecSeries,
    getEpisodes,
    getSeriesFavById
}