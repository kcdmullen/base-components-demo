import { createApp } from 'vue'
import { registerPlugins } from '@/plugins'
import GlobalComponents from './globals'
import App from './App.vue'
import '@/assets/main.css'

export const app = createApp(App)

registerPlugins(app)

app.use(GlobalComponents).mount('#app')
