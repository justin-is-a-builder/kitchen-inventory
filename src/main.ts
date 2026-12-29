import { createApp } from "vue";
import { IonicVue } from "@ionic/vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";

import "@ionic/vue/css/core.css";
import "@ionic/vue/css/normalize.css";
import "@ionic/vue/css/structure.css";
import "@ionic/vue/css/typography.css";

import "./styles/index.css";

const app = createApp(App);

app.use(IonicVue);
app.use(createPinia());
app.use(router);

app.mount("#app");

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register("/sw.js").catch((error) => {
    console.error("Service worker registration failed:", error);
  });
}
