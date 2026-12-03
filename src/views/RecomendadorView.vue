<script setup>
import { ref } from "vue";
import { recomendar } from "@/services/recomendador";

const { recetas = [] } = defineProps(["recetas"]);

const response = ref("");
const cargando = ref(false);
const error = ref("");

const consultar = async (e) => {
  const pregunta = e.target.pregunta.value.trim();
  if (!pregunta) return;

  cargando.value = true;
  error.value = "";
  response.value = "";

  const resumenRecetas = recetas.map((r) => ({
    id: r.idMeal,
    nombre: r.strMeal,
    categoria: r.strCategory || "",
    origen: r.strArea || ""
  }));

  try {
    const respuesta = await recomendar(
      `${pregunta}. Basate únicamente en estas recetas disponibles: ${JSON.stringify(resumenRecetas)}`
    );
    response.value = respuesta;
  } catch (err) {
    error.value = err.message || "Ocurrió un error al consultar el recomendador.";
  } finally {
    cargando.value = false;
  }
};
</script>

<template>
  <div class="my-3">
    <form @submit.prevent="consultar" class="d-flex gap-2">
      <input
        type="text"
        name="pregunta"
        id="pregunta"
        class="form-control"
        placeholder="Ej: ¿Qué me recomendás rápido o con pollo?"
        :disabled="cargando"
      />
      <button type="submit" class="btn btn-primary" :disabled="cargando">
        {{ cargando ? "Pensando..." : "Recomendar" }}
      </button>
    </form>

    <p v-if="error" class="text-danger mt-2">{{ error }}</p>
    <div v-else-if="response" class="alert alert-info mt-2">
      {{ response }}
    </div>
  </div>
</template>