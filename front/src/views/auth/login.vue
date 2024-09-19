<template>
    <div class="h-screen flex flex-col justify-center items-center text-white">
        <h2 class="text-5xl">Qui est-ce ?</h2>

        <div class="flex gap-8 mt-12">
            <div @click="LoginMachin()">CONNECT</div>
            <div v-for='(elem, key) in Profiles' :key="key" @click="GoToBrowse(elem.id)"
                class="text-center text-lg cursor-pointer group">
                <img src="https://external-preview.redd.it/on-boneworks-aesthetic-of-substantiation-v0-n_AtInhsMt0qhCrMiPCK0lDokMO7MdQdIBi4t5pyYT0.jpg?auto=webp&s=8a73fdefba7940c53af88b2ac78be5e2408562ff"
                    class="w-44 rounded-md group-hover:border-2" />
                <div>{{ elem.name }}</div>
            </div>
        </div>

    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import { authService } from "@/_service/betaseries/auth.service.js";


export default {
    name: 'HomeView',
    components: {},
    computed: {
        ...mapGetters(['Profiles'])
    },
    methods: {
        ...mapActions(['setActualProfile']),
        GoToBrowse(profileID) {
            this.setActualProfile(profileID)
            this.$router.push({ name: 'accueil' })
        },
        LoginMachin() {
            console.log("LoginMachin triggered");
            const url = authService.login();
            window.location.href = url;
        }
    }
}            

</script>

<!--style lang="scss">
#content-browse {
    position: absolute;

    color: white;

    align-items: center;
    bottom: 5.5vw;
    display: flex;
    flex-direction: column;
    justify-content: center;
    left: 0;
    right: 0;
    top: 0px;
    z-index: 100;

    text-align: center;

    h2 {
        font-size: 3.5vw;

        color: #fff;
        font-weight: unset;
        width: 100%;
    }

    animation-duration: 0.3s;
    animation-timing-function: ease-in-out;
    animation-name: scaleAnim;


    font-weight: bold;
}

@keyframes scaleAnim {
    0% {
        transform: scale(1.2);
        opacity: 0.0;
    }
    100% {
        transform: scale(1);
        opacity: 1;
    }
}


.container-profile {
    margin-top: 2.8vw;

    display: flex;
    justify-content: center;
    align-items: center;

    color: gray;

    .cont-img {
        width: 10vw;
        height: 10vw;
        border-radius: 5px;

        background-image: url("https://external-preview.redd.it/on-boneworks-aesthetic-of-substantiation-v0-n_AtInhsMt0qhCrMiPCK0lDokMO7MdQdIBi4t5pyYT0.jpg?auto=webp&s=8a73fdefba7940c53af88b2ac78be5e2408562ff");
        background-size: cover;
    }

    :hover {
        color: white;

        .cont-img {
            box-shadow: inset 0px 0px 0px 4px white;
        }
    }

    figure {            component: Login

        cursor: pointer;
        margin: 1vw;
    }

    figcaption {
        font-size: 1.3vw;
        margin-top: 5%;
    }
}
</style-->