import './assets/app.css';

import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import { themeKey } from './constants';

const theme = localStorage.getItem(themeKey) || 'dark';
document.documentElement.dataset.theme = theme;

const app = createApp(App);

app.use(createPinia());

app.mount('#app');

if ('serviceWorker' in navigator) {
    if (import.meta.env.PROD) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register(
                import.meta.env.BASE_URL + 'sw.js',
            );
        });
    } else {
        // 开发环境清理历史注册与缓存，避免缓存优先策略导致改代码不生效
        navigator.serviceWorker.getRegistrations().then((registrations) => {
            registrations.forEach((registration) => registration.unregister());
        });
        if (window.caches) {
            caches.keys().then((keys) => keys.forEach((key) => caches.delete(key)));
        }
    }
}