<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { buscarRecetasPorNombre } from '../services/mealService';
import Item from '../components/Item.vue';

const route = useRoute();

const recetas = ref([]);
const termino = ref('');
const filtroCategoria = ref('');
const cargando = ref(false);
const error = ref(null);

const categoriasDisponibles = computed(() => {
  const unicas = new Set(recetas.value.map((r) => r.strCategory).filter(Boolean));
  return [...unicas];
});

const recetasFiltradas = computed(() => {
  if (!filtroCategoria.value) return recetas.value;
  return recetas.value.filter((r) => r.strCategory === filtroCategoria.value);
});

async function ejecutarBusqueda() {
  const query = (route.query.search || '').trim();
  termino.value = query;
  filtroCategoria.value = '';
  cargando.value = true;
  error.value = null;

  try {
    recetas.value = await buscarRecetasPorNombre(query);
  } catch (e) {
    error.value = e.message || 'No se pudieron buscar las recetas.';
  } finally {
    cargando.value = false;
  }
}

onMounted(ejecutarBusqueda);
watch(() => route.query.search, ejecutarBusqueda);
</script>

<template>
  <section class="container py-4">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
      <h1 class="h3 mb-0">
        {{ termino ? `Resultados para "${termino}"` : 'Todas las recetas' }}
      </h1>

      <select
        v-if="categoriasDisponibles.length > 1"
        v-model="filtroCategoria"
        class="form-select w-auto"
      >
        <option value="">Filtrar por categoría (todas)</option>
        <option v-for="cat in categoriasDisponibles" :key="cat" :value="cat">
          {{ cat }}
        </option>
      </select>
    </div>

    <p v-if="cargando">Buscando recetas...</p>

    <div v-else-if="error" class="alert alert-danger">
      <p class="mb-2">{{ error }}</p>
      <button class="btn btn-sm btn-outline-danger" @click="ejecutarBusqueda">
        Reintentar
      </button>
    </div>

    <div v-else-if="recetasFiltradas.length === 0" class="alert alert-secondary">
      No se encontraron recetas que coincidan con "{{ termino }}".
    </div>

    <div v-else class="row g-3">
      <div
        v-for="receta in recetasFiltradas"
        :key="receta.idMeal"
        class="col-12 col-sm-6 col-md-4 col-lg-3"
      >
        <Item :receta="receta" />
      </div>
    </div>
  </section>
</template>