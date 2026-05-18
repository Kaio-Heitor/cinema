<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const featuredMovie = {
  title: "Homem de ferro",
  // Adicionei a sinopse aqui
  description: "Tony Stark, um bilionário industrial e mestre engenheiro, constrói uma armadura tecnologicamente avançada para combater o crime após ser mantido refém.",
  image: "https://imgs.search.brave.com/mOhQd12xqOa5yaRZIbnD3FPp-SsXzGlZGSfp7_hH_xU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvaXJv/bi1tYW4tYmFja2dy/b3VuZC0yeDR0Y2Fm/em80Y2F5OGozLmpw/Zw"
}

const nowPlaying = ref([
  { id: 1, title: "The Batman", rating: "4.8", image: "https://uauposters.com.br/media/catalog/product/cache/1/small_image/333x500/9df78eab33525d08d6e5fb8d27136e95/2/5/258820220222-uau-posters-the-batman-filmes-1.jpg" },
  { id: 2, title: "Homem-Aranha", rating: "4.5", image: "https://uauposters.com.br/media/catalog/product/cache/1/small_image/333x500/9df78eab33525d08d6e5fb8d27136e95/1/6/162320140525-uau-posters-filmes-homem-aranha--spider-man-tobey-2.jpg" },
  { id: 3, title: "Hellraiser", rating: "4.7", image: "https://uauposters.com.br/media/catalog/product/cache/1/thumbnail/800x930/9df78eab33525d08d6e5fb8d27136e95/8/0/800820251110-uau-posters-hellraiser-terror-filmes.jpg" },
  { id: 4, title: "Interstellar", rating: "4.6", image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" },
  { id: 5, title: "Doutor Estranho", rating: "4.4", image: "https://uauposters.com.br/media/catalog/product/cache/1/small_image/333x500/9df78eab33525d08d6e5fb8d27136e95/2/5/250120220222-uau-posters-doctor-strange-in-the-multiverse-of-madness-doutor-estranho-no-multiverso-da-loucura-filmes-1.jpg" }
])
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
          <button class="bg-cyan-400 text-black px-4 py-2 rounded-lg font-black uppercase text-xl">Ingresso</button>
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