<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const recentSearches = ref(['Scarface', 'Sem volta para casa', 'Pâncico'])

const categories = [
  { name: 'Ação', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400', color: 'from-blue-900/80' },
  { name: 'Ficção Científica', image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400', color: 'from-purple-900/80' },
  { name: 'Terror', image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400', color: 'from-red-900/80' },
  { name: 'Drama', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400', color: 'from-orange-900/80' }
]

const recommended = ref([
  { title: 'Homem-aranha 2', genre: 'Sci-Fi', duration: '2h 45m', rating: '8.9', image: 'https://imgs.search.brave.com/RC5IEtx81rhSoRJyL55az7EByAkM4kMGqH-UiAdtpjg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91YXVw/b3N0ZXJzLmNvbS5i/ci9tZWRpYS9jYXRh/bG9nL3Byb2R1Y3Qv/Y2FjaGUvMS9zbWFs/bF9pbWFnZS8zMzN4/NTAwLzlkZjc4ZWFi/MzM1MjVkMDhkNmU1/ZmI4ZDI3MTM2ZTk1/LzEvNi8xNjI2MjAx/NDA1MjUtdWF1LXBv/c3RlcnMtZmlsbWVz/LWhvbWVtLWFyYW5o/YS0yLS1zcGlkZXIt/bWFuLTItdG9iZXkt/NC0yLmpwZw' },
  { title: 'Gente grande 2', genre: 'Comédia', duration: '1h 58m', rating: '7.4', image: 'https://imgs.search.brave.com/gq98RIf7O4evfzi3aSE_gOYsqpIScfyK7QU8Hpwddrc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5mc3RhdGljLmNv/bS85UUM4QjZiSmJI/aklvYmRzV2tkTGJB/LWdtdlE9LzMyMng0/Nzgvc21hcnQvZmls/dGVyczpmb3JtYXQo/d2VicCkvbWVkaWEv/bW92aWVzL2NvdmVy/cy8yMDEwLzA5Lzlh/MWYzZjQwNjI5Zjg3/M2NkM2M5NzUwOTJi/YjMxNTMwLmpwZw' },
  { title: 'It: A coisa', genre: 'Terror', duration: '3h 12m', rating: '9.2', image: 'https://imgs.search.brave.com/6ND21ugl1wK53K3rEvF9kv71JUzL_KUYDg29U6zBAMg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91YXVw/b3N0ZXJzLmNvbS5i/ci9tZWRpYS9jYXRh/bG9nL3Byb2R1Y3Qv/Y2FjaGUvMS9zbWFs/bF9pbWFnZS8zMzN4/NTAwLzlkZjc4ZWFi/MzM1MjVkMDhkNmU1/ZmI4ZDI3MTM2ZTk1/LzEvMS8xMTEyMjAx/ODAyMjYtdWF1LXBv/c3RlcnMtZmlsbWVz/LXRlcnJvci1pdC1h/LWNvaXNhLXBhbGhh/Y28uanBn' },
  { title: 'O Massacre da Serra Elétrica', genre: 'Thriller', duration: '2h 05m', rating: '8.1', image: 'https://imgs.search.brave.com/msJt1Sc64oeTTEPl6ykiUGm1cQxMUnpRmovpzny1AWs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9ici53/ZWIuaW1nMy5hY3N0/YS5uZXQvY18zMTBf/NDIwL3BpY3R1cmVz/LzE1LzAzLzA5LzIw/LzQzLzA0NzUwMS5q/cGc' },
  { title: 'Halloween Ends', genre: 'Thriller', duration: '2h 05m', rating: '8.1', image: 'https://imgs.search.brave.com/sHR0SiCQ_QFXzE4C3gB-tgOmJkKdmlcGAeIAsbXqNwg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjFoVktSSW1zbEwu/anBn' },
  { title: 'Psicopata Americano', genre: 'Thriller', duration: '2h 05m', rating: '8.1', image: 'https://imgs.search.brave.com/AyCNOmJ2ULKpwDPXYJ6QQ4ds87r70r9uIno4DxR-utY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/Y3VsdHVyYWdlbmlh/bC5jb20vaW1hZ2Vu/cy9wc2ljb3BhdGEt/YW1lcmljYW5vLXBv/c3Rlci5qcGc_Y2xh/c3M9YXJ0aWNsZQ' }
])
</script>

<template>
  <div class="bg-[#060608] min-h-screen text-white font-sans pb-32 overflow-x-hidden no-scrollbar">
    
    <header class="flex items-center justify-between p-6 sticky top-0 z-50 bg-[#060608]/95 backdrop-blur-md">
      <div class="flex items-center gap-4">
        <span class="text-cyan-400 text-2xl cursor-pointer">☰</span>
        <h1 class="text-2xl font-black text-cyan-400 italic tracking-tighter uppercase">CINE+</h1>
      </div>

      <div @click="router.push('/perfil')" class="w-10 h-10 rounded-full border-2 border-zinc-800 overflow-hidden cursor-pointer">
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kaio" class="w-full h-full object-cover">
      </div>
    </header>

    <main class="px-6 space-y-8">
      
      <div class="relative group">
        <span class="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-lg group-focus-within:text-cyan-400 transition-colors">
          🔍
        </span>

        <input 
          type="text" 
          placeholder="Procure seus filmes"
          class="w-full bg-zinc-900/50 border border-zinc-800/80 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-cyan-400/50 transition-all"
        >
      </div>

      <section>
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold tracking-tight">Recentes</h3>

          <button class="text-cyan-400 text-[10px] font-black uppercase tracking-widest">
            Limpar pesquisas
          </button>
        </div>

        <div class="space-y-3">
          <button
            v-for="search in recentSearches"
            :key="search"
            type="button"
            class="w-full flex items-center justify-between bg-zinc-900/30 p-4 rounded-2xl border border-zinc-800/40 hover:bg-cyan-400/20 hover:border-cyan-400 transition-all duration-300"
          >
            <div class="flex items-center gap-4 text-zinc-400 group-hover:text-cyan-400">
              <span class="text-lg">🕒</span>
              <span class="text-sm font-medium">{{ search }}</span>
            </div>

            <span class="text-zinc-700 text-xs">↗</span>
          </button>
        </div>
      </section>

      <section>
        <h3 class="text-xl font-bold tracking-tight mb-4">Categorias Popuares</h3>

        <div class="grid grid-cols-2 gap-3">
          <div v-for="cat in categories" :key="cat.name" class="relative h-24 rounded-2xl overflow-hidden group cursor-pointer">
            <img :src="cat.image" class="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-500">

            <div :class="['absolute inset-0 bg-gradient-to-br transition-opacity group-hover:opacity-60', cat.color]"></div>

            <div class="absolute inset-0 flex items-center justify-center">
              <span class="text-[10px] font-black tracking-[0.3em] uppercase">
                {{ cat.name }}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xl font-bold tracking-tight">Recomendados</h3>

          <div class="flex gap-2">
            <div class="bg-cyan-400 p-2 rounded-lg text-black text-xs">🔳</div>
            <div class="bg-zinc-900 p-2 rounded-lg text-zinc-500 text-xs">≡</div>
          </div>
        </div>

        <div class="grid grid-cols-6 gap-x-4 gap-y-8">
          <div v-for="item in recommended" :key="item.title" class="group cursor-pointer">
            <div class="relative aspect-[2/3] rounded-3xl overflow-hidden mb-3 border border-white/5">
              <img :src="item.image" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">

              <div class="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 border border-white/10">
                <span class="text-[10px] text-yellow-400">★</span>
                <span class="text-[10px] font-black">{{ item.rating }}</span>
              </div>
            </div>

            <h4 class="font-bold text-sm text-zinc-200 group-hover:text-cyan-400 transition-colors">
              {{ item.title }}
            </h4>

            <p class="text-[10px] text-zinc-500 font-medium mt-1">
              {{ item.genre }} • {{ item.duration }}
            </p>
          </div>
        </div>
      </section>
    </main>

    <nav class="fixed bottom-0 left-0 right-0 bg-[#060608]/95 backdrop-blur-xl border-t border-white/5 p-5 flex justify-around items-center z-50">
      <div @click="router.push('/')" class="flex flex-col items-center gap-1 text-zinc-600 cursor-pointer">
        <span class="text-xl">🎬</span>
        <span class="text-[8px] font-black uppercase tracking-tighter">Home</span>
      </div>

      <div @click="router.push('/perfil')" class="flex flex-col items-center gap-1 text-zinc-600 cursor-pointer">
        <span class="text-xl">👤</span>
        <span class="text-[8px] font-black uppercase tracking-tighter">Profile</span>
      </div>
    </nav>
  </div>
</template>

<style scoped>
.no-scrollbar {
  scrollbar-width: none;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>