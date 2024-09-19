<template>
    <nav :class="['fixed top-0 px-8 w-full h-12 flex justify-between items-center z-[999] transition-all duration-500', { 'bg-[#141414]': scrollPosition > 1 }]">

        <div class="flex w-full h-full gap-8 items-center">
            <img src="@/assets/webflix.png" class="w-14 h-fit">
            <div class="flex items-center justify-center font-GothamBlod gap-4">
                <a @click="swapPage('br_home')" :class="['cursor-pointer text-[#e5e5e5] text-[0.73vw] transition-all duration-400', { 'text-white font-bold': isActive('br_home', true) }]">Accueil</a>
                <a @click="swapPage('br_series')" :class="['cursor-pointer text-[#e5e5e5] text-[0.73vw] transition-all duration-400', { 'text-white font-bold': isActive('br_series') }]">Séries</a>
                <a @click="swapPage('br_my_list')" :class="['cursor-pointer text-[#e5e5e5] text-[0.73vw] transition-all duration-400', { 'text-white font-bold': isActive('br_my_list') }]">Ma liste</a>
                <a @click="swapPage('br_friends')" :class="['cursor-pointer text-[#e5e5e5] text-[0.73vw] transition-all duration-400', { 'text-white font-bold': isActive('friends') }]">Mes amis</a>
            </div>
        </div>

        <div class="cursor-pointer rounded group text-[0.8vw]">
            <div class="flex justify-center items-center gap-2">
                <img class="w-4 rounded-sm" src="https://external-preview.redd.it/on-boneworks-aesthetic-of-substantiation-v0-n_AtInhsMt0qhCrMiPCK0lDokMO7MdQdIBi4t5pyYT0.jpg?auto=webp&s=8a73fdefba7940c53af88b2ac78be5e2408562ff" />
                <span class="border-[5px] border-white border-t-transparent border-l-transparent border-r-transparent transition-transform duration-300 group-hover:rotate-180"></span>
            </div>

            <div class="hidden group-hover:block absolute top-8 right-8 w-32 bg-black border border-white">
                <div class="flex gap-2 items-center h-7 px-3 text-white">
                    <img class="w-4 rounded-sm" src="https://external-preview.redd.it/on-boneworks-aesthetic-of-substantiation-v0-n_AtInhsMt0qhCrMiPCK0lDokMO7MdQdIBi4t5pyYT0.jpg?auto=webp&s=8a73fdefba7940c53af88b2ac78be5e2408562ff" />
                    <a class="hover:underline" >{{ this.user?.login }}</a>
                </div>

                <div class="flex justify-center items-center h-6 border-t border-white text-white">
                    <div @click="logout()" class="hover:underline">Se déconnecter</div>
                </div>
            </div>
        </div>
    </nav>
</template>

<script>
export default {
    name: 'NavBar',
    data: function () {
        return {
            user: JSON.parse(localStorage.getItem('userData')).user,
            scrollPosition: null
        }
    },
    methods: {
        isActive(name, main) {
            if (main && this.$route.name === 'browse') {
                return true;
            }
            return this.$route.name === name;
        },
        swapPage(routename) {
            this.$router.push({ name: routename });
        },
        logout() {
            localStorage.clear('userData')
            this.$router.push({ name: 'login' });
        },
        onScroll() {
            this.scrollPosition = window.scrollY;
        }
    },
    created() {
        window.addEventListener('scroll', this.onScroll);
    },
    deactivated() {
        window.removeEventListener('scroll', this.onScroll);
    },
}
</script>