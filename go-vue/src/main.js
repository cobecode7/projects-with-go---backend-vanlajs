import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

// استيراد Bootstrap
import 'bootstrap/dist/css/bootstrap.rtl.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// استيراد Font Awesome
import '@fortawesome/fontawesome-free/css/all.min.css'

// استيراد ملفات CSS العامة
import '@/assets/styles/main.scss'

// تعيين اتجاه الصفحة
import { setDirection } from '@/utils/direction'
setDirection('rtl')

const app = createApp(App)

app.use(store)
app.use(router)

app.mount('#app')
