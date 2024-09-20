import axiosClient from "../resources/betaseries.js";

const getMemberByName = (name) => axiosClient.get(`/members/search?login=${name}%25&limit=5&locale=fr`).then((response) => response.data)

const getMemberInfoById = (uid) => axiosClient.get(`/members/infos?id=${uid}&locale=fr`).then((response) => response.data)

export const memberService = {
    getMemberByName,
    getMemberInfoById
}