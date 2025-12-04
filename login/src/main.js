import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app=createApp();
app.use(router);
app.use(vuetify);

createApp(App).mount('#app')
