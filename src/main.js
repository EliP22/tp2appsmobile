import { createApp } from 'vue'
import App from './App.vue'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
// import hola from "./ejemplo.js"  export default
// import {hola} from "./ejemplo.js"
import router from './router/index.js'
import { VueQueryPlugin } from "@tanstack/vue-query"
// https://vuetifyjs.com/en/getting-started/installation/#existing-projects

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import './assets/main.css';

const vuetify = createVuetify({
  components,
  directives,
})

createApp(App)
  .use(router)
  .use(VueQueryPlugin)
  .use(vuetify)
  .mount('#app')
