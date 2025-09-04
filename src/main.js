import { createApp } from 'vue'
// import './style.css'
import App from './App.vue'
import router from './router'
import api from './api'
import 'vant/lib/index.css'
const app = createApp(App)
app.use(router)
app.mount('#app')
// 全局挂载api
app.config.globalProperties.$api = api