import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import RecetasView from '../views/RecetasView.vue';
import DetalleView from '../views/DetalleView.vue';
import FavoritosView from '../views/FavoritosView.vue';
import RecomendadorView from '../views/RecomendadorView.vue';
import SearchView from '../views/SearchView.vue';

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/recetas', name: 'recetas', component: RecetasView },
  { path: '/detalle/:id', name: 'detalle', component: DetalleView, props: true },
  { path: '/favoritos', name: 'favoritos', component: FavoritosView },
  { path: '/recomendador', name: 'recomendador', component: RecomendadorView },
  { path: '/search', name: 'search', component: SearchView },
  { path: '/:pathMatch(.*)*', redirect: '/' }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;