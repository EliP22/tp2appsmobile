<script setup>
import { ref, computed, onMounted } from 'vue';
import { useQueryClient } from '@tanstack/vue-query';
import {
  buscarRecetasPorNombre,
  obtenerCategorias,
  filtrarPorCategoria
} from '../services/mealService';
import Item from '../components/Item.vue';
import RecomendadorView from './RecomendadorView.vue';

const queryClient = useQueryClient();

const recetas = ref([]);
const categorias = ref([]);
const busqueda = ref('');
const categoriaSeleccionada = ref('');

const cargando = ref(false);
const error = ref(null);

// Paginación local
const currentPage = ref(1);
const porPagina = 8;

// Favoritos en localStorage
const STORAGE_KEY = 'recetas_favoritas';
const favoritosIds = ref(
  JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]').map((f) => f.idMeal)
);

const totalPaginas = computed(() =>
  Math.max(1, Math.ceil(recetas.value.length / porPagina))
);

const recetasPaginadas = computed(() => {
  const inicio = (currentPage.value - 1) * porPagina;
  return recetas.value.slice(inicio, inicio + porPagina);
});

function toggleFavorito(receta) {
  const guardados = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const existe = guardados.some((item) => item.idMeal === receta.idMeal);

  const actualizados = existe
    ? guardados.filter((item) => item.idMeal !== receta.idMeal)
    : [
        ...guardados,
        {
          idMeal: receta.idMeal,
          strMeal: receta.strMeal,
          strMealThumb: receta.strMealThumb,
          strCategory: receta.strCategory || categoriaSeleccionada.value || '',
          strArea: receta.strArea || ''
        }
      ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(actualizados));
  favoritosIds.value = actualizados.map((f) => f.idMeal);
}

async function cargarCategorias() {
  try {
    categorias.value = await queryClient.fetchQuery({
      queryKey: ['categorias'],
      queryFn: obtenerCategorias,
      staleTime: 1000 * 60 * 30
    });
  } catch (e) {
    console.error('Error al cargar categorías:', e);
  }
}

async function cargarRecetas() {
  cargando.value = true;
  error.value = null;
  currentPage.value = 1;

  try {
    if (categoriaSeleccionada.value) {
      recetas.value = await queryClient.fetchQuery({
        queryKey: ['recetas-categoria', categoriaSeleccionada.value],
        queryFn: () => filtrarPorCategoria(categoriaSeleccionada.value),
        staleTime: 1000 * 60 * 5
      });
    } else {
      recetas.value = await queryClient.fetchQuery({
        queryKey: ['recetas-busqueda', busqueda.value.trim()],
        queryFn: () => buscarRecetasPorNombre(busqueda.value.trim()),
        staleTime: 1000 * 60 * 5
      });
    }
  } catch (e) {
    error.value = e.message || 'No se pudieron cargar las recetas.';
  } finally {
    cargando.value = false;
  }
}

function manejarBusqueda() {
  categoriaSeleccionada.value = '';
  cargarRecetas();
}

function manejarCambioCategoria() {
  busqueda.value = '';
  cargarRecetas();
}

function cambiarPagina(nuevaPagina) {
  if (nuevaPagina >= 1 && nuevaPagina <= totalPaginas.value) {
    currentPage.value = nuevaPagina;
  }
}

onMounted(() => {
  cargarCategorias();
  cargarRecetas();
});
</script>

<template>
  <section class="recetas-view">
    <h1>Catálogo de Recetas</h1>


    <RecomendadorView :recetas="recetas" />


    <div class="filtros">
      <form @submit.prevent="manejarBusqueda">
        <input
          v-model="busqueda"
          type="search"
          placeholder="Buscar receta por nombre (ej. Chicken, Pasta)..."
        />
        <button type="submit">Buscar</button>
      </form>

      <select v-model="categoriaSeleccionada" @change="manejarCambioCategoria">
        <option value="">Todas las categorías</option>
        <option
          v-for="cat in categorias"
          :key="cat.idCategory"
          :value="cat.strCategory"
        >
          {{ cat.strCategory }}
        </option>
      </select>
    </div>

    <p v-if="cargando">Cargando recetas...</p>

    <div v-else-if="error">
      <p>{{ error }}</p>
      <button @click="cargarRecetas">Reintentar</button>
    </div>

    <p v-else-if="recetas.length === 0">
      No se encontraron recetas para tu búsqueda.
    </p>

  
    <template v-else>
      <div class="grid-recetas">
        <Item
          v-for="receta in recetasPaginadas"
          :key="receta.idMeal"
          :receta="receta"
          :esFavorito="favoritosIds.includes(receta.idMeal)"
          @toggle-favorito="toggleFavorito"
        />
      </div>

      <nav v-if="totalPaginas > 1" class="paginacion">
        <button
          :disabled="currentPage === 1"
          @click="cambiarPagina(currentPage - 1)"
        >
          Anterior
        </button>
        <span>Página {{ currentPage }} de {{ totalPaginas }}</span>
        <button
          :disabled="currentPage === totalPaginas"
          @click="cambiarPagina(currentPage + 1)"
        >
          Siguiente
        </button>
      </nav>
    </template>
  </section>
</template>