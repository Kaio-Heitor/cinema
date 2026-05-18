<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const recentSearches = ref(['Interstellar', 'Dune: Part Two', 'Christopher Nolan'])

const categories = [
  { name: 'ACTION', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400', color: 'from-blue-900/80' },
  { name: 'SCI-FI', image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400', color: 'from-purple-900/80' },
  { name: 'HORROR', image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400', color: 'from-red-900/80' },
  { name: 'DRAMA', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400', color: 'from-orange-900/80' }
]

const recommended = ref([
  { title: 'Cyber Odyssey', genre: 'Sci-Fi', duration: '2h 45m', rating: '8.9', image: 'https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZno4Yv2oG6oP.jpg' },
  { title: 'Neon Nightfall', genre: 'Action', duration: '1h 58m', rating: '7.4', image: 'https://image.tmdb.org/t/p/w500/r7DuyYJ0szZ1ueycZJpYp2BrpOO.jpg' },
  { title: 'The Last Horizon', genre: 'Drama', duration: '3h 12m', rating: '9.2', image: 'https://image.tmdb.org/t/p/w500/7YpSAnInX89T878C0vG8vXI6tS6.jpg' },
  { title: 'Zero Protocol', genre: 'Thriller', duration: '2h 05m', rating: '8.1', image: 'https://image.tmdb.org/t/p/w500/k68nPLb9716C9H9t9rB36Bs6hpz.jpg' },
  { title: 'Zero Protocol', genre: 'Thriller', duration: '2h 05m', rating: '8.1', image: 'https://image.tmdb.org/t/p/w500/k68nPLb9716C9H9t9rB36Bs6hpz.jpg' },
  { title: 'Zero Protocol', genre: 'Thriller', duration: '2h 05m', rating: '8.1', image: 'https://image.tmdb.org/t/p/w500/k68nPLb9716C9H9t9rB36Bs6hpz.jpg' }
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
        <span class="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-lg group-focus-within:text-cyan-400 transition-colors">🔍</span>
        <input 
          type="text" 
          placeholder="Search for movies, actors, directors"
          class="w-full bg-zinc-900/50 border border-zinc-800/80 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-cyan-400/50 transition-all"
        >
      </div>

      <section>
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold tracking-tight">Recent</h3>
          <button class="text-cyan-400 text-[10px] font-black uppercase tracking-widest">Clear All</button>
        </div>
        <div class="space-y-3">
          <div v-for="search in recentSearches" :key="search" class="flex items-center justify-between bg-zinc-900/30 p-4 rounded-2xl border border-zinc-800/40">
            <div class="flex items-center gap-4 text-zinc-400">
              <span class="text-lg">🕒</span>
              <span class="text-sm font-medium">{{ search }}</span>
            </div>
            <span class="text-zinc-700 text-xs">↗</span>
          </div>
        </div>
      </section>

      <section>
        <h3 class="text-xl font-bold tracking-tight mb-4">Popular Categories</h3>
        <div class="grid grid-cols-2 gap-3">
          <div v-for="cat in categories" :key="cat.name" class="relative h-24 rounded-2xl overflow-hidden group cursor-pointer">
            <img :src="cat.image" class="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-500">
            <div :class="['absolute inset-0 bg-gradient-to-br transition-opacity group-hover:opacity-60', cat.color]"></div>
            <div class="absolute inset-0 flex items-center justify-center">
              <span class="text-[10px] font-black tracking-[0.3em] uppercase">{{ cat.name }}</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xl font-bold tracking-tight">Recommended for you</h3>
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
            <h4 class="font-bold text-sm text-zinc-200 group-hover:text-cyan-400 transition-colors">{{ item.title }}</h4>
            <p class="text-[10px] text-zinc-500 font-medium mt-1">{{ item.genre }} • {{ item.duration }}</p>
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