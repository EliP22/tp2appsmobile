<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { obtenerDetalleReceta } from '../services/mealService';

const route = useRoute();
const receta = ref(null);
const cargando = ref(true);
const error = ref(null);
const esFavorito = ref(false);

const STORAGE_KEY = 'recetas_favoritas';

const ingredientes = computed(() => {
  if (!receta.value) return [];
  const lista = [];
  for (let i = 1; i <= 20; i++) {
    const ing = receta.value[`strIngredient${i}`];
    const med = receta.value[`strMeasure${i}`];
    if (ing && ing.trim()) {
      lista.push(`${med ? med.trim() : ''} ${ing.trim()}`.trim());
    }
  }
  return lista;
});

function verificarFavorito() {
  if (!receta.value) return;
  const guardados = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  esFavorito.value = guardados.some((item) => item.idMeal === receta.value.idMeal);
}

function toggleFavorito() {
  if (!receta.value) return;
  const guardados = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const existe = guardados.some((item) => item.idMeal === receta.value.idMeal);

  const actualizados = existe
    ? guardados.filter((item) => item.idMeal !== receta.value.idMeal)
    : [...guardados, {
        idMeal: receta.value.idMeal,
        strMeal: receta.value.strMeal,
        strMealThumb: receta.value.strMealThumb,
        strCategory: receta.value.strCategory,
        strArea: receta.value.strArea
      }];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(actualizados));
  esFavorito.value = !existe;
}

async function cargar() {
  cargando.value = true;
  error.value = null;
  receta.value = null;
  try {
    receta.value = await obtenerDetalleReceta(route.params.id);
    verificarFavorito();
  } catch (e) {
    error.value = e.message || 'No se pudo cargar la receta.';
  } finally {
    cargando.value = false;
  }
}

onMounted(cargar);
watch(() => route.params.id, cargar);
</script>

<template>
  <section v-if="cargando">Cargando receta...</section>

  <section v-else-if="error">
    <p>{{ error }}</p>
    <button @click="cargar">Reintentar</button>
  </section>

  <section v-else-if="receta" class="detalle">
    <RouterLink to="/recetas">← Volver al listado</RouterLink>

    <h1>{{ receta.strMeal }}</h1>
    <p>{{ receta.strCategory }} | {{ receta.strArea }}</p>

    <button @click="toggleFavorito">
      {{ esFavorito ? '★ Quitar de favoritos' : '☆ Guardar en favoritos' }}
    </button>

    <img :src="receta.strMealThumb" :alt="receta.strMeal" />

    <h2>Ingredientes</h2>
    <ul>
      <li v-for="(item, idx) in ingredientes" :key="idx">{{ item }}</li>
    </ul>

    <h2>Instrucciones</h2>
    <p style="white-space: pre-line">{{ receta.strInstructions }}</p>

    <p v-if="receta.strYoutube">
      <a :href="receta.strYoutube" target="_blank" rel="noopener noreferrer">
        Ver preparación en YouTube
      </a>
    </p>
  </section>

  <section v-else>
    <p>No se encontró la receta solicitada.</p>
    <RouterLink to="/recetas">← Volver al listado</RouterLink>
  </section>
</template>