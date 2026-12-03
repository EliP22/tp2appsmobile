<script setup>
import { ref, onMounted } from 'vue';
import { obtenerRecetaAleatoria } from '../services/mealService';

const destacada = ref(null);
const cargando = ref(true);
const error = ref(null);

async function cargarDestacada() {
  cargando.value = true;
  error.value = null;
  try {
    destacada.value = await obtenerRecetaAleatoria();
  } catch (e) {
    error.value = e.message;
  } finally {
    cargando.value = false;
  }
}

onMounted(cargarDestacada);
</script>

<template>
  <section class="home">
    <header class="hero">
      <h1>Explorador de Recetas</h1>
      <p>Busca platos por nombre, filtra por categoría, guarda tus favoritos y descubre ideas con nuestro recomendador.</p>
      <div class="hero-actions">
        <RouterLink to="/recetas" class="btn">Explorar recetas</RouterLink>
        <RouterLink to="/recomendador" class="btn-sec">Pedir recomendación IA</RouterLink>
      </div>
    </header>

    <section class="destacada">
      <h2>Receta sugerida del día</h2>

      <p v-if="cargando">Cargando sugerencia...</p>

      <div v-else-if="error">
        <p>{{ error }}</p>
        <button @click="cargarDestacada">Reintentar</button>
      </div>

      <article v-else-if="destacada" class="card-destacada">
        <img :src="destacada.strMealThumb" :alt="destacada.strMeal" />
        <div>
          <h3>{{ destacada.strMeal }}</h3>
          <p>{{ destacada.strCategory }} · {{ destacada.strArea }}</p>
          <RouterLink :to="`/detalle/${destacada.idMeal}`" class="btn">Ver preparación</RouterLink>
          <button @click="cargarDestacada" class="btn-sec">Otra sugerencia</button>
        </div>
      </article>
    </section>
  </section>
</template>