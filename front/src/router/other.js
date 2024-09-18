import Vue from 'vue';
import Router from 'vue-router';
import HomeProfileList from '../views/ProfileList.vue'
import * as browse from '@/views/browse'

Vue.use(Router);

function isAuthenticated() {
    return !!localStorage.getItem('userToken');
}

const router = new Router({
    mode: 'history',
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeProfileList
        },
        {
            path: '/dashboard',
            name: 'dashboard',
            component: browse.BrowseLayout,
            children: [
                { path: 'home', name: 'br_home', component: browse.Home },
                { path: 'my_list', name: 'br_my_list', component: browse.MyList },

                { path: '/:pathMatch(.*)*', redirect: '/browse/accueil' }
            ]
        }
    ]
});

router.beforeEach((to, from, next) => {
    if (isAuthenticated() && to.name === 'home') {
        next({ name: 'dashboard' });
    }  else {
        next();
    }
});

export default router;