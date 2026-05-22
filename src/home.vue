<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const featuredMovie = {
  title: "Homem de ferro",
  // Adicionei a sinopse aqui
  description: "Tony Stark, um bilionário industrial e mestre engenheiro, constrói uma armadura tecnologicamente avançada para combater o crime após ser mantido refém.",
  image: "https://wallpapers.com/images/hd/iron-man-background-2x4tcafzo4cay8j3.jpg"
}

const nowPlaying = ref([])

onMounted(async () => {
  try {
    const response = await fetch('http://localhost:3000/api/filmes')
    const data = await response.json()

    nowPlaying.value = data.map(filme => ({
      id: filme.id,
      title: filme.titulo,
      rating: "4.8",
      image: filme.imagem
    }))
  } catch (error) {
    console.log('Erro ao buscar filmes:', error)
  }
})
</script>

<template>
  <div class="bg-[#060608] min-h-screen text-white font-sans pb-24 overflow-x-hidden">
    
    <header class="flex items-center justify-between p-6 sticky top-0 z-50 bg-[#060608]/90 backdrop-blur-md">
      <div class="flex items-center gap-4">
        <span class="text-cyan-400 text-2xl cursor-pointer">☰</span>
        <h1 class="text-2xl font-black text-cyan-400 italic tracking-tighter uppercase leading-none">CINE+</h1>
      </div>
      <div class="flex items-center gap-4">
        <button @click="router.push('/pesquisa')" class="w-10 h-10 flex items-center justify-center rounded-full border-2 border-cyan-400 text-cyan-400 transition-all hover:bg-cyan-400 hover:text-black">
          <span class="text-lg">🔍</span>
        </button>
        <div @click="router.push('/perfil')" class="w-10 h-10 rounded-full border-2 border-cyan-400 overflow-hidden p-0.5 cursor-pointer">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kaio" class="w-full h-full rounded-full object-cover">
        </div>
      </div>
    </header>

    <section class="relative w-full h-[300px] sm:h-[350px] overflow-hidden mb-8">
      <img :src="featuredMovie.image" class="w-full h-full object-cover opacity-60">
      <div class="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent"></div>
      <div class="absolute bottom-0 p-6 space-y-3">
        <h2 class="text-2xl sm:text-3xl font-black uppercase tracking-tighter leading-none">{{ featuredMovie.title }}</h2>
        
        <p class=" sm:text-xs text-zinc-400 max-w-[280px] sm:max-w-md leading-relaxed line-clamp-3">
          {{ featuredMovie.description }}
        </p>

        <div class="flex gap-2">
          <router-link to="/filme/6" class="btn-ingresso">
  SESSÕES
</router-link>
          <button class="btn-trailer">
            TRAILER
          </button>
         
        </div>
      </div>
    </section>

    <section class="px-6">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-xs font-black uppercase tracking-[0.2em] text-zinc-500">Recomendações</h3>
        <span class="text-cyan-400 font-bold">Veja todos</span>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-2">
        <div v-for="movie in nowPlaying" :key="movie.id" @click="router.push(`/detalhes/${movie.id}`)" class="group cursor-pointer">
          <div class="relative aspect-[2/3] rounded-md overflow-hidden border border-white/5">
            <img :src="movie.image" class="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all">
            <div class="absolute top-1 right-1 bg-black/80 px-1 py-0.5 rounded text-xs font-black text-cyan-400">{{ movie.rating }} ★</div>
          </div>
          
          <h4 class="mt-2 sm:mt-1.5 font-bold text-xs text-zinc-300 uppercase truncate">
            {{ movie.title }}
          </h4>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
div::-webkit-scrollbar {
  display: none;
}
/* Limita o texto a 3 linhas caso a sinopse seja muito longa */
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;  
  overflow: hidden;
}
</style>