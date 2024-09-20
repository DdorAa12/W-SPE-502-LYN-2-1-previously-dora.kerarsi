<template>
    <div class="bg-[rgb(40,40,40)] w-44 h-24 p-4 flex flex-col gap-2" v-if="userInfos">
        {{ userInfos?.login }}

        <div class="flex gap-4">
            <button
                    class='duration-200 font-bold text-[10px] rounded-sm w-fit px-2 py-1 text-white border border-white'
                    @click="handlerRemoveUserFriend"
            >
                Suprimer
            </button>

            <button v-if="userInfos?.is_blocked"
                    class='duration-200 font-bold text-[10px] rounded-sm w-fit px-2 py-1 text-white border border-white'
                    @click="handlerUnblockUser"
            >
                Débloquer
            </button>

            <button v-else
                    class='duration-200 font-bold text-[10px] rounded-sm w-fit px-2 py-1 text-white border border-white'
                    @click="handlerBlockUser"
            >
                Bloquer
            </button>
        </div>
    </div>
</template>

<script setup>
import {ref} from 'vue';
import {friendsService} from "@/_service/betaseries/friends.service.js";
import {memberService} from "@/_service/betaseries/member.service.js";

const props = defineProps(['userData']);
const userInfos = ref({});

const loadUserId = async () => {
    const rescueUser = await memberService.getMemberInfoById(props.userData.id);
    userInfos.value = rescueUser.member;

    console.log(userInfos.value)
};

const handlerBlockUser = async () => {
    const getUserInfos = await friendsService.blockUserById(props.userData.id);
    userInfos.value = getUserInfos.member;
};

const handlerRemoveUserFriend = async () => {
    await friendsService.removeFriends(props.userData.id);
    userInfos.value = null;
};

const handlerUnblockUser = async () => {
    const getUserInfos = await friendsService.unblockUserById(props.userData.id);
    userInfos.value = getUserInfos.member;
};

loadUserId();
</script>
