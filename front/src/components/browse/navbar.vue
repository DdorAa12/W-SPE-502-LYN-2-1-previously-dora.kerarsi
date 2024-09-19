<template>
    <nav :class="{ nottransparent: scrollPosition > 1 }">
        <img src="@/assets/webflix.png">
        <div class="container-nav" >
            <a @click="swapPage('br_home')" :class="{ active: isActive('accueil', true) }">Accueil</a>
            <a @click="swapPage('series')"  :class="{ active: isActive('series') }">Séries</a>
            <a @click="swapPage('films')"  :class="{ active: isActive('films') }">Films</a>
            <a @click="swapPage('my-list')"  :class="{ active: isActive('my-list') }">Ma liste</a>
        </div>

        <div class="content-cProfile">
            <div class="content-deroulant">
                <div class="box"
                    v-for='(elem, key) in GetProfile'
                    :key="key"
                >
                    <div class="logo-prof">

                    </div>
                    <a @click="changeProfile(elem.id)">{{ elem.name }}</a>
                </div>
                
                <div class="box finish" @click="swapPage('home')">
                    <a>Se déconnecter</a>
                </div>
            </div>
            <span class="caret"></span>
        </div>
    </nav>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
    name: 'NavBar',
    data: function () {
        return {
            scrollPosition: null
        }
    },
    computed: {
        ...mapGetters(['Profiles', 'ActualProfile']),
        GetProfile() {
            var Profile = []
            
            this.Profiles.forEach((value) => {
                if (value.id != this.ActualProfile) {
                    Profile.push(value)
                }
            })

            return Profile
        }
    },
    methods: {
        ...mapActions(['setActualProfile']),
        isActive(name, main) {
            if (main && this.$route.name == 'browse') {
                return true
            }
            if (this.$route.name == name) {
                return true
            }
            return false
        },
        swapPage(routename) {
            this.$router.push({ name: routename })
        },
        onScroll () {
            this.scrollPosition = window.scrollY
        },
        changeProfile(profileID) {
            this.setActualProfile(profileID)
            this.$router.push({ name: 'accueil' })
        }
    },
    created () {
        window.addEventListener('scroll', this.onScroll);
    },
    deactivated () {
        window.removeEventListener('scroll', this.onScroll);
    },
}
</script>

<style lang="scss">
.nottransparent {
    background-color: rgb(20, 20, 20);
}

nav {
    top: 0;

    display: flex;
    flex-wrap: wrap;
    // justify-content: center;
    align-items: center;

    position: fixed;
    width: 100%;
    height: 70px;

    background-color: transparent;
    // background-color: transparent;

    z-index: 999;

    .container-nav {
        margin-left: 2vw;
    }

    img {
        margin-left: 3vw;
        width: 5.208333333333333vw;
    }

    a {
        color: #e5e5e5;
        font-size: 0.73vw;
        margin-right: 20px;
        cursor: pointer;
        transition: all 0.4s;
    }
    a:hover {
        opacity: 0.6;
    }
    a.active {
        font-family: "Gotham-Blod";
        color: white;
    }


    .content-cProfile {
        cursor: pointer;
        position: absolute;
        width: 1.8vw;
        height: 1.8vw;
        right: 4vw;

        border-radius: 5px;
        background-image: url("https://external-preview.redd.it/on-boneworks-aesthetic-of-substantiation-v0-n_AtInhsMt0qhCrMiPCK0lDokMO7MdQdIBi4t5pyYT0.jpg?auto=webp&s=8a73fdefba7940c53af88b2ac78be5e2408562ff");
        background-size: cover;

        .content-deroulant {
            display: none;
            position: absolute;
            background-color: black;

            top: 1.5vw;
            right: -50%;
            width: 180px;

            border: 1px solid white;

            .box {
                color: white;
                height: 40px;
                text-decoration: none;

                display: flex;
                justify-content: left;
                align-items: center;

                a {
                    margin-left: 0.3vw;
                }

                a:hover {
                    color: white;
                    text-decoration: underline;
                }

                .logo-prof {
                    margin-left: 0.5vw;
                    margin-right: 0.2vw;
                    width: 1.5vw;
                    height: 1.5vw;

                    border-radius: 5px;
                    background-image: url("https://external-preview.redd.it/on-boneworks-aesthetic-of-substantiation-v0-n_AtInhsMt0qhCrMiPCK0lDokMO7MdQdIBi4t5pyYT0.jpg?auto=webp&s=8a73fdefba7940c53af88b2ac78be5e2408562ff");
                    background-size: cover;
                }
            }
            .finish {
                a {
                    margin-left: 1.9vw;
                }
                border-top: 1px solid white;
            }
        }
        
    }
    .content-cProfile:hover {
        .content-deroulant{
            display: block;
        }
        .caret {
            transform: rotate(180deg);
        }
    }

    .caret {
        position: absolute;
        top: 0.7vw;
        right: -1vw;

        border-color: #fff transparent transparent;
        border-style: solid;
        border-width: 5px 5px 0;
        height: 0;
        margin-left: 10px;
        transition: transform 367ms cubic-bezier(.21,0,.07,1);
        width: 0;
    }

    transition: all 0.5s;
}
</style>
  