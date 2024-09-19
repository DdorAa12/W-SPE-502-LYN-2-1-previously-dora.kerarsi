import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './index.css';

// Importer FontAwesome
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { faCheck } from '@fortawesome/free-solid-svg-icons'; 
library.add(faPlus, faCheck);

// Créer l'application Vue
const app = createApp(App);

// Enregistrer le composant FontAwesomeIcon globalement
app.component('font-awesome-icon', FontAwesomeIcon);

// Utiliser le routeur
app.use(router);

// Monter l'application
app.mount('#app');
