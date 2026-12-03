<script setup>
import { RouterLink } from 'vue-router';
import Search from './Search.vue';
</script>

<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
      <RouterLink class="navbar-brand" to="/">
        <slot name="logo">RecetasApp</slot>
      </RouterLink>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <RouterLink class="nav-link" to="/">Inicio</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/recetas">Recetas</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/favoritos">Favoritos</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/recomendador">Recomendador IA</RouterLink>
          </li>
        </ul>
        <Search />
      </div>
    </div>
  </nav>
</template>