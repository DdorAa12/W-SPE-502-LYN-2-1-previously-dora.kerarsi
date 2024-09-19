import axiosClient from "../resources/betaseries.js";

const getSeries = () => axiosClient.get(`/shows/random?nb=1&summary=false&locale=fr`).then((response) => response.data);

const getTrendsSeries = () => axiosClient.get(`/shows/random?nb=5&summary=false&locale=fr`).then((response) => response.data);

const getRecSeries = () => axiosClient.get('/shows/recommendations').then((response) => response.data)

export const seriesService = {
    getSeries,
    getTrendsSeries,
    getRecSeries
}