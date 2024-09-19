import axiosClient from "../resources/betaseries.js";

const getFriendsById = (uid) => axiosClient.get(`/friends/list?id=${uid}&blocked=false&summary=false&locale=fr`).then((response) => response.data)

const sendAddFriends = (uid) => axiosClient.post(`/friends/friend?id=${uid}&locale=fr`).then((response) => response.data)
const removeFriends = (uid) => axiosClient.delete(`/friends/friend?id=${uid}&locale=fr`).then((response) => response.data)

const blockUserById = (uid) => axiosClient.post(`/friends/block?id=${uid}&locale=fr`).then((response) => response.data)
const unblockUserById = (uid) => axiosClient.delete(`/friends/block?id=${uid}&locale=fr`).then((response) => response.data)


export const friendsService = {
    getFriendsById,
    sendAddFriends,
    removeFriends,
    blockUserById,
    unblockUserById
}