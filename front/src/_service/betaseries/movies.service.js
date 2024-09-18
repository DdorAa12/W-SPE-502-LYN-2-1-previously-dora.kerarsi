import axiosClient from "../resources/betaseries.js";

const getMovies = () => axiosClient.get(``);

export const userService = {
    getMovies
}