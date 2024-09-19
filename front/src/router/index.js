import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/auth/login.vue';
import * as browse from '@/views/browse';
import { authService } from "@/_service/betaseries/auth.service.js";

function isAuthenticated() {
    return true
    //return !!localStorage.getItem('userToken');
}

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'home',
            component: browse.BrowseLayout,
            children: [
                { path: 'home', name: 'br_home', component: browse.Home },
                { path: 'my_list', name: 'br_my_list', component: browse.MyList },

                { path: '/:pathMatch(.*)*', redirect: '/dashboard/home' }
            ]
        },
        {
            path: '/login',
            name: 'login',
            component: Login
        },
        {
            path: '/auth',
            name: 'auth',
            component: Login,
            beforeEnter: async (to, from, next) => {
                const code = to.query.code;
                if (code) {
                    try {
                        const userData = await authService.UserData(code);
                        console.log('userData' , userData);
                        next('/home');
                    } catch (error) {
                        console.error('Erreur lors de la récupération des données utilisateur :', error);
                        next('/login');
                    }
                }
                next();
            }
        }
    ]

});

router.beforeEach((to, from, next) => {
    if (!isAuthenticated() && to.name === 'home') next({ name: 'login' })

    if (isAuthenticated() && to.name === 'login') {
        next({ name: 'br_home' });
    } else {
        next();
    }
});

export default router;
