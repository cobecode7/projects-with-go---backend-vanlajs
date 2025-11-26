import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { setupToast } from './utils/toast'

import './styles.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
setupToast(app)

app.mount('#app')
