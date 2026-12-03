<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const nombre = ref('');

const buscar = () => {
  router.push({
    path: '/search',
    query: { search: nombre.value.trim() }
  });
};
</script>

<template>
  <form class="d-flex" role="search" @submit.prevent="buscar">
    <input
      v-model="nombre"
      class="form-control me-2"
      name="search"
      type="search"
      placeholder="Buscar receta..."
      aria-label="Buscar receta"
    />
    <button class="btn btn-outline-success" type="submit">Buscar</button>
  </form>
</template>