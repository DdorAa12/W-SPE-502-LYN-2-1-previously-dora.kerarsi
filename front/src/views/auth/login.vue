<template>
    <div class="h-screen flex flex-col justify-center items-center text-white animate-loginAnim">
        <h2 class="text-5xl">Qui est-ce ?</h2>

        <div class="flex gap-8 mt-12">
            <div class="text-center text-lg cursor-pointer group" @click="LoginToBetaseries()">
                <img src="https://external-preview.redd.it/on-boneworks-aesthetic-of-substantiation-v0-n_AtInhsMt0qhCrMiPCK0lDokMO7MdQdIBi4t5pyYT0.jpg?auto=webp&s=8a73fdefba7940c53af88b2ac78be5e2408562ff"
                    class="w-44 rounded-md group-hover:border-2" />
                <div>Connexion</div>
            </div>
        </div>

    </div>
</template>

<script>
import { authService } from "@/_service/betaseries/auth.service.js";

export default {
    name: 'LoginView',
    methods: {
        LoginToBetaseries() {
            console.log("LoginMachin triggered");
            const url = authService.login();
            window.location.href = url;
        }
    }
}            

</script>