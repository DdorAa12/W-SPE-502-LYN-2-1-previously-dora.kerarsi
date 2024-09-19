<template>
    <div class="text-white pt-24 px-8 flex flex-col gap-16">
        <div>
            <div class="flex justify-between">
                <div>Recherche de membres</div>

                <div class="flex gap-4">
                    <input
                            v-model="searchUser"
                            list="l-filter-keywords" id="filter-keywords" name="filter-keywords"
                            placeholder="Nom du membre"
                            class="w-64 px-2 bg-[#202020] text-sm text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-transparent focus:border-transparent"
                    />

                    <button
                            class='duration-200 font-bold text-sm rounded-sm w-fit px-5 py-1 text-white border border-white'
                            @click="handlerSearchUser"
                    >
                        Rechercher
                    </button>
                </div>
            </div>

            <div class="flex gap-4 mt-4">
                <template
                        v-for='(user, key) in userSearchLists'
                        :key="key"
                >
                    <user-card :userData="user" />
                </template>
            </div>
        </div>

        <div>
            <h1>Listes d'amis</h1>

            <div class="flex gap-4 mt-4">
                <template
                        v-for='(user, key) in userFriendsLists'
                        :key="key"
                >
                    <friend-card :userData="user" />
                </template>
            </div>
        </div>

        <div>
            <h1>Liste des demandes d'amis</h1>
        </div>

    </div>
</template>

<script setup>
import { ref } from 'vue';
import UserCard from "../components/friends/userCard.vue";
import {memberService} from "@/_service/betaseries/member.service.js";
import {friendsService} from "@/_service/betaseries/friends.service.js";
import FriendCard from "@/views/browse/components/friends/friendCard.vue";

const userId = JSON.parse(localStorage.getItem('userData')).user.id;
const searchUser = ref('');
const userSearchLists = ref([]);
const userFriendsLists = ref([]);

const handlerSearchUser = async () => {
    const lists = await memberService.getMemberByName(searchUser.value)
    userSearchLists.value = lists.users
}

const loadFriends = async () => {
    const userFriendsData = await friendsService.getFriendsById(userId)
    userFriendsLists.value = userFriendsData.users
};

loadFriends();
</script>

<style scoped>

</style>