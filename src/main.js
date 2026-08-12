import { createApp } from 'vue'
import './assets/style.css'
import App from './App.vue'
import zhCN from './locales/zh-CN.json'

document.documentElement.lang = zhCN.meta.locale
document.title = zhCN.meta.title

createApp(App).mount('#app')
