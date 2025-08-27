import { createApp } from 'vue';
import App from './App.vue';
import router from './router/index.js';

// Vue 3 Buefy
import Buefy from 'buefy'
import 'buefy/dist/buefy.css'

// Element Plus
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';

import './assets/main.css';
import './assets/font/font.css';

// fontawesome
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faInfoCircle } from '@fortawesome/free-solid-svg-icons';
library.add(faInfoCircle)

// register Swiper custom elements
import { register } from 'swiper/element/bundle';
register();

const app = createApp(App);

app.use(router);
app.use(ElementPlus);
app.use(Buefy);
app.component('font-awesome-icon', FontAwesomeIcon)

app.mount('#app');
