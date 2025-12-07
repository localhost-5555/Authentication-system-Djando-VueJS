import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'

import FloatingVue from 'floating-vue'
import 'floating-vue/dist/style.css'

// PrimeVue
import PrimeVue from 'primevue/config'
import ConfirmationService from 'primevue/confirmationservice'
import ToastService from 'primevue/toastservice'
import Aura from '@primeuix/themes/aura';

// PrimeVue components (needed for global registration)
import ConfirmDialog from 'primevue/confirmdialog'
import Toast from 'primevue/toast'

const app = createApp(App)

const pinia = createPinia()

app.use(FloatingVue)
app.use(PrimeVue, {
    theme: {
        preset: Aura
    }
});
app.use(pinia)
app.use(router)
app.use(ConfirmationService);
app.use(ToastService);
app.component('ConfirmDialog', ConfirmDialog)
app.component('Toast', Toast)
app.mount('#app')