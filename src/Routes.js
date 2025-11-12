import { createRouter, createWebHistory } from "vue-router";
import LoginComponent from "./components/LoginComponent.vue";
import PerfilPersonalComponent from "./components/PerfilPersonalComponent.vue";
import SubordinadosComponent from "./components/SubordinadosComponent.vue";

const myRoutes = [
  { path: "/login", component: LoginComponent },
  { path: "/perfil",  meta: { showMenu: true }, component: PerfilPersonalComponent },
  { path: "/subordinados",  meta: { showMenu: true }, component: SubordinadosComponent },
];

const router = createRouter({
  history: createWebHistory(),
  routes: myRoutes,
});

export default router;
