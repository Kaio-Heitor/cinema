<script setup>
import { ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const movie = ref(null)

const movies = [
  { id: 1, title: "THE BATMAN" },
  { id: 2, title: "SONIC 3" }
]

watchEffect(() => {
  movie.value = movies.find(m => m.id === Number(route.params.id))
})
</script>

<template>
  <div v-if="movie" class="p-6 bg-[#0d0d0f] min-h-screen text-white flex flex-col items-center">
    <header class="w-full flex justify-between items-center mb-8">
      <button @click="router.push('/')" class="text-cyan-400 text-3xl">←</button>
      <h1 class="text-2xl font-black italic text-cyan-400">CINE+</h1>
    </header>

    <div class="w-full max-w-sm bg-zinc-900 rounded-[40px] overflow-hidden border border-zinc-800 shadow-2xl">
      
      <div class="h-32 flex items-center justify-center bg-zinc-900">
        <h2 class="text-2xl font-black italic uppercase text-white tracking-tighter text-center px-4">
          {{ movie.title }}
        </h2>
      </div>

      <div class="p-8 flex flex-col items-center gap-6 bg-zinc-900/50 border-t border-zinc-800/50">
        <div class="bg-white p-4 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.05)]">
          <img :src="`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Ticket-${movie.id}`" 
               class="w-32 h-32" 
               alt="QR Code">
        </div>
        
        <div class="text-center">
          <p class="font-black text-cyan-400 tracking-[0.2em] text-[10px] mb-1">BOOKING ID</p>
          <p class="font-mono text-white text-sm opacity-80">#CP-2944-X812</p>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
/* Remove qualquer scrollbar indesejada */
div::-webkit-scrollbar {
  display: none;
}
</style>