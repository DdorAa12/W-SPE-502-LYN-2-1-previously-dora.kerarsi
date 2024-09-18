import { createRouter, createWebHashHistory } from 'vue-router'
import HomeProfileList from '../views/ProfileList.vue'

import * as browse from '@/views/browse'

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeProfileList
    },
    {
        path: '/browse',
        name: 'browse',
        component: browse.BrowseLayout,
        children: [
            { path: 'accueil', name: 'accueil', component: browse.Accueil },
            { path: 'my-list', name: 'my-list', component: browse.Mylist },

            { path: '/:pathMatch(.*)*', redirect: '/browse/accueil' }
        ]
    }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

export default router