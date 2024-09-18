import axiosClient from "../resources/betaseries.js";

const login = () => axiosClient.post(`/members/access_token`);

export const authService = {
    login
}