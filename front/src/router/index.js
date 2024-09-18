import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/auth/login.vue';
import * as browse from '@/views/browse';

function isAuthenticated() {
    return !!localStorage.getItem('userToken');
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
        }
    ]
});

router.beforeEach((to, from, next) => {
    if (!isAuthenticated() && to.name === 'home') next({ name: 'login' })

    if (isAuthenticated() && to.name === 'login') {
        next({ name: 'home' });
    } else {
        next();
    }
});

export default router;
