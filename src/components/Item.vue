<script setup>
import { onMounted, ref } from 'vue';

const { receta } = defineProps(['receta']);
const isFavorito = ref(false);
const STORAGE_KEY = 'recetas_favoritas';

function obtenerFavoritos() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

onMounted(() => {
  const favoritos = obtenerFavoritos();
  if (favoritos.some((r) => r.idMeal === receta.idMeal)) {
    isFavorito.value = true;
  }
});

const toggleFavorito = () => {
  let favoritos = obtenerFavoritos();

  if (favoritos.some((r) => r.idMeal === receta.idMeal)) {
    favoritos = favoritos.filter((r) => r.idMeal !== receta.idMeal);
    isFavorito.value = false;
  } else {
    favoritos.push({
      idMeal: receta.idMeal,
      strMeal: receta.strMeal,
      strMealThumb: receta.strMealThumb,
      strCategory: receta.strCategory || '',
      strArea: receta.strArea || ''
    });
    isFavorito.value = true;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(favoritos));
};
</script>

<template>
  <div class="card h-100">
    <img
      :src="receta.strMealThumb"
      :alt="receta.strMeal"
      class="card-img-top"
      loading="lazy"
    />
    <div class="card-body d-flex flex-column justify-content-between">
      <div>
        <h5 class="card-title">{{ receta.strMeal }}</h5>
        <p v-if="receta.strCategory || receta.strArea" class="card-text text-muted">
          {{ [receta.strCategory, receta.strArea].filter(Boolean).join(' · ') }}
        </p>
      </div>

      <div class="mt-2">
        <button
          type="button"
          class="btn btn-sm"
          :class="isFavorito ? 'btn-danger' : 'btn-primary'"
          @click="toggleFavorito"
        >
          {{ isFavorito ? 'Quitar' : 'Favorito' }}
        </button>
        <RouterLink :to="'/detalle/' + receta.idMeal" class="btn btn-sm btn-outline-secondary ms-2">
          Ver receta
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped></style>