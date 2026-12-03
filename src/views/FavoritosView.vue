<script setup>
import { onMounted, ref } from 'vue';
import Item from '../components/Item.vue';

const STORAGE_KEY = 'recetas_favoritas';
const favoritos = ref([]);
const usuario = ref(null);

function cargarFavoritos() {
  favoritos.value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

onMounted(() => {
  usuario.value = JSON.parse(localStorage.getItem('perfil'));
  cargarFavoritos();
});
</script>

<template>
  <v-container class="py-8 py-md-12">
    <v-row justify="center">
      <v-col v-if="usuario" cols="12" lg="10">
        <v-card class="bg-white text-dark pa-5 pa-sm-6" rounded="xl" elevation="2">
          <div class="d-flex flex-column flex-sm-row align-center ga-5">
            <v-avatar size="90" color="grey-lighten-3">
              <v-img :src="usuario.photoURL" cover alt="Foto de perfil"></v-img>
            </v-avatar>
            <div class="text-center text-sm-start">
              <p class="text-overline text-medium-emphasis mb-1">Mi perfil</p>
              <h1 class="text-h5 font-weight-bold mb-1">¡Hola!</h1>
              <p class="text-body-1">{{ usuario.email }}</p>
            </div>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" lg="10" class="pt-2">
        <v-card class="bg-white text-dark" rounded="xl" elevation="2">
          <v-card-title class="d-flex align-center ga-3 px-5 px-sm-7 py-5">
            <v-icon icon="mdi-heart" color="red-darken-1"></v-icon>
            <span class="text-h6 font-weight-bold">Mis Recetas Favoritas</span>
          </v-card-title>
          <v-divider></v-divider>

          <v-card-text class="pa-4 pa-sm-6">
            <!-- TransitionGroup reemplaza al div.row que contiene el v-for -->
            <TransitionGroup
              v-if="favoritos.length"
              name="list"
              tag="div"
              class="row g-3"
              @click="cargarFavoritos"
            >
              <div
                v-for="receta in favoritos"
                :key="receta.idMeal"
                class="col-12 col-sm-6 col-md-4"
              >
                <Item :receta="receta" />
              </div>
            </TransitionGroup>

            <v-sheet v-else class="bg-light text-secondary pa-6 text-center" rounded="lg">
              <v-icon icon="mdi-heart-outline" size="32" color="grey"></v-icon>
              <p class="text-body-1 mt-2">Todavía no guardaste recetas en favoritos.</p>
              <RouterLink to="/recetas" class="btn btn-primary btn-sm mt-2">
                Explorar recetas
              </RouterLink>
            </v-sheet>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.list-move,
.list-enter-active,
.list-leave-active {
  transition: all 0.35s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: scale(0.92);
}

.list-leave-active {
  position: absolute;
}
</style>