<template>
  <div class="min-h-screen bg-zinc-950 text-white font-sans">
    
    <header class="sticky top-0 w-full z-50 flex justify-between items-center px-12 h-20 bg-zinc-950/90 backdrop-blur-md border-b border-white/5">
      <div class="flex items-center gap-12">
        <h1 class="text-3xl font-black text-cyan-400 tracking-tighter uppercase">Cine+</h1>
        <nav class="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest text-gray-400">
          <a href="#" class="text-cyan-400">Home</a>
          <a href="#" class="hover:text-white transition">Movies</a>
          <a href="#" class="hover:text-white transition">Series</a>
          <a href="#" class="hover:text-white transition">My List</a>
        </nav>
      </div>
      
      <div class="flex items-center gap-6">
        <span class="material-symbols-outlined cursor-pointer hover:text-cyan-400">search</span>
        <span class="material-symbols-outlined cursor-pointer hover:text-cyan-400">notifications</span>
        <div class="w-10 h-10 rounded-lg bg-cyan-400 overflow-hidden border-2 border-cyan-400">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kaio" alt="avatar" />
        </div>
      </div>
    </header>

    <section class="relative w-full h-[80vh] flex items-center px-12 overflow-hidden">
      <div class="absolute inset-0">
        <img
          class="w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/60 to-transparent"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
      </div>

      <div class="relative z-10 max-w-2xl">
        <span class="bg-cyan-400 text-black text-xs font-black px-2 py-1 rounded mb-4 inline-block">ORIGINAL CINE+</span>
        <h2 class="text-7xl font-black text-white leading-none uppercase mb-4">NEON GENESIS</h2>
        <p class="text-gray-300 text-lg mb-8 leading-relaxed">
          In a world where light is the only currency, a digital nomad discovers a 
          hidden sequence that could reset civilization. The journey to the last 
          server begins now.
        </p>
        
        <div class="flex gap-4">
          <button class="flex items-center gap-3 bg-white text-black font-bold px-8 py-4 rounded-md hover:bg-cyan-400 transition-all">
            <span class="material-symbols-outlined">play_arrow</span> Play Now
          </button>
          <button class="flex items-center gap-3 bg-zinc-500/30 text-white backdrop-blur-md px-8 py-4 rounded-md border border-white/10 hover:bg-zinc-500/50 transition">
            <span class="material-symbols-outlined">info</span> More Info
          </button>
        </div>
      </div>
    </section>

    <section class="px-12 py-12">
      <div class="flex justify-between items-end mb-8">
        <div>
          <h3 class="text-cyan-400 text-sm font-bold uppercase tracking-widest mb-1">Trending</h3>
          <h4 class="text-3xl font-bold">Now Playing</h4>
        </div>
        <button class="text-gray-400 hover:text-cyan-400 font-bold transition">View All Projects →</button>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        <div
          v-for="movie in movies"
          :key="movie.title"
          class="group cursor-pointer"
        >
          <div class="relative overflow-hidden rounded-xl aspect-[2/3] border border-white/5 shadow-2xl">
            <img :src="movie.image" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
               <span class="material-symbols-outlined text-5xl">play_circle</span>
            </div>
          </div>
          <h4 class="text-white font-bold mt-4 group-hover:text-cyan-400 transition">{{ movie.title }}</h4>
          <p class="text-gray-500 text-sm italic">{{ movie.genre }}</p>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
const movies = [
  {
    title: "The Silent Echo",
    genre: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&auto=format&fit=crop"
  },
  {
    title: "Velocity Zero",
    genre: "Action",
    image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=500&auto=format&fit=crop"
  },
  {
    title: "The Last Gate",
    genre: "Fantasy",
    image: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=500&auto=format&fit=crop"
  },
  {
    title: "Starlight Drift",
    genre: "Drama",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop"
  },
  {
    title: "Deep Code",
    genre: "Thriller",
    image: "https://images.unsplash.com/photo-1500462859194-885860bb8ece?w=500&auto=format&fit=crop"
  }
]
</script>