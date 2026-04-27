<script setup>
import { ref, computed, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const movie = ref(null)
const sessaoSelecionada = ref("24 OUT • 19:45")

const movies = [
  { id: 1, title: "THE BATMAN", image: "https://uauposters.com.br/media/catalog/product/cache/1/small_image/333x500/9df78eab33525d08d6e5fb8d27136e95/2/5/258820220222-uau-posters-the-batman-filmes-1.jpg" },
  { id: 2, title: "SONIC 3", image: "https://image.tmdb.org/t/p/w500/d8R0u49XYp8clveYgc9R09YI6Vf.jpg" }
]

const selectedSeats = ref([])
const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G']
const cols = ['01', '02', '03', '04', '05', '06', '07', '08']

watchEffect(() => {
  movie.value = movies.find(m => m.id === Number(route.params.id))
})

const toggleSeat = (r, c) => {
  const id = r + c
  if (selectedSeats.value.includes(id)) {
    selectedSeats.value = selectedSeats.value.filter(s => s !== id)
  } else {
    selectedSeats.value.push(id)
  }
}

const totalPrice = computed(() => (selectedSeats.value.length * 32.0).toFixed(2))

const selectedSeatsSummary = computed(() => {
  if (selectedSeats.value.length === 0) return "Nenhum assento selecionado"
  const groupedByRow = selectedSeats.value.reduce((acc, seatId) => {
    const row = seatId[0]
    const col = seatId.slice(1)
    if (!acc[row]) acc[row] = []
    acc[row].push(col)
    return acc
  }, {})
  return Object.entries(groupedByRow)
    .map(([row, cols]) => `Fila ${row}: ${cols.sort().join(', ')}`)
    .join(' / ')
})
</script>

<template>
  <div class="h-screen w-screen bg-[#0d0d0f] text-white font-sans overflow-hidden flex flex-col">
    
    <header class="p-6 flex items-center justify-between bg-[#0d0d0f]">
      <div class="flex items-center gap-4">
        <button @click="router.back()" class="text-zinc-500 text-3xl">←</button>
        <h1 class="text-cyan-400 font-black text-2xl italic uppercase tracking-tighter">CINE+</h1>
      </div>
      <div class="w-11 h-11 rounded-full border-2 border-zinc-700 overflow-hidden p-0.5">
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kaio" class="w-full h-full object-cover rounded-full">
      </div>
    </header>

    <main class="flex-1 overflow-y-auto no-scrollbar pb-[300px]">
      <div class="mt-6 flex flex-col items-center">
        <div class="w-2/3 h-0.5 bg-gradient-to-r from-transparent via-cyan-600/60 to-transparent rounded-full"></div>
        <p class="text-[10px] text-zinc-600 tracking-[0.5em] uppercase mt-2 font-bold">Tela</p>
      </div>

      <div class="px-6 mt-12 flex flex-col gap-3 items-center">
        <div v-for="row in rows" :key="row" class="flex gap-2.5">
          <div v-for="col in cols" :key="col" @click="toggleSeat(row, col)"
            :class="[
              selectedSeats.includes(row+col) 
              ? 'bg-cyan-400 text-black border-cyan-400' 
              : 'border-zinc-800 text-transparent'
            ]"
            class="w-7 h-7 border-2 rounded flex items-center justify-center text-[9px] font-black cursor-pointer transition-all duration-75">
            {{ row+col }}
          </div>
        </div>
      </div>

      <div class="mt-10 px-8 flex justify-center gap-6 pb-10">
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 border border-zinc-700 rounded-sm"></div>
          <span class="text-[8px] text-zinc-500 uppercase">Disponível</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 bg-cyan-400 rounded-sm"></div>
          <span class="text-[8px] text-zinc-500 uppercase">Selecionado</span>
        </div>
      </div>
    </main>

    <footer class="fixed bottom-0 left-0 w-full p-6 bg-[#0d0d0f] border-t border-zinc-800/50 flex flex-col items-center gap-4 z-[100]">
      <div v-if="movie" class="w-full max-w-sm flex items-center justify-between">
        <div class="flex items-center gap-3">
          <img :src="movie.image" class="w-12 h-16 rounded object-cover border border-zinc-800">
          <div class="text-left">
            <h3 class="text-sm font-black uppercase leading-none mb-1">{{ movie.title }}</h3>
            <p class="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">IMAX • 12+</p>
          </div>
        </div>
        <div class="text-right">
          <p class="text-[9px] text-zinc-500 font-bold uppercase">Preço Total</p>
          <p class="text-xl font-black text-white">R$ {{ totalPrice }}</p>
        </div>
      </div>

      <button 
        @click="router.push(`/ingresso/${movie?.id}`)" 
        :disabled="selectedSeats.length === 0"
        :class="[selectedSeats.length === 0 ? 'opacity-50 grayscale' : 'active:scale-95']"
        class="w-full max-w-sm bg-cyan-400 text-black py-4 rounded-xl font-black uppercase text-xs tracking-widest transition-all"
      >
        Confirmar Reserva
      </button>
    </footer>
  </div>
</template>

<style scoped>
/* Remove a barra visual mas permite o scroll */
.no-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>