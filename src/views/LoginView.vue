<script setup>
import { ref } from "vue"
import { loginGoogle, loginGithub } from "../services/auth"
import { useRouter } from "vue-router"

const usuario = ref(null)
const route = useRouter()

async function ingresarGoogle(){
  usuario.value = await loginGoogle()
}

async function ingresarGithub(){
  try {
    usuario.value = await loginGithub()
    route.push({ path: "/perfil" })
  } catch (error) {

  }
}

</script>
<template>
  <div v-if="!usuario" >
    <button  @click="ingresarGoogle">Continuar con google</button>
    <button  @click="ingresarGithub">Continuar con github</button>
  </div>
  <div v-else >
    <p>Hola, {{ usuario.nombre }} - {{ usuario.email }}</p>
  </div>
</template>
