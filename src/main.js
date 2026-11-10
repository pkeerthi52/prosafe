import { createApp } from 'vue'
import './style.css'
import reveal from './directives/reveal.js'

import App from './App.vue'
import router from './router'

const app = createApp(App)
app.directive('reveal', reveal)
app.use(router)
app.mount('#app')

