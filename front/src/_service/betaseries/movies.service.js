import axiosClient from "../resources/betaseries.js";

const getMovies = () => axiosClient.get(``);

export const moviesService = {
    getMovies
}