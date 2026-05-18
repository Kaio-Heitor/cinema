<script setup>
import { ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const movie = ref(null)
const sessaoSelecionada = ref(null)

const movies = [
  { 
    id: 1, 
    title: "THE BATMAN", 
    format: "IMAX 3D",
    elenco: [
      { nome: "Robert Pattinson", foto: "https://imgs.search.brave.com/9j8aLI5_s9qnAZn_sSEGPD4yvBTYeDcIDRJIqIbkBhY/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy90/aHVtYi84LzhjL1Jv/YmVydF9QYXR0aW5z/b25fYXRfQmVybGlu/YWxlXzIwMjUuanBn/LzUxMnB4LVJvYmVy/dF9QYXR0aW5zb25f/YXRfQmVybGluYWxl/XzIwMjUuanBn" },
      { nome: "Zoë Kravitz", foto: "https://imgs.search.brave.com/PqsEop1LR-_GlFPh3CR9YCI4V_4GnvyyzSvNnZkcJEk/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy90/aHVtYi9kL2QyL1pv/ZV9LcmF2aXR6XzIw/MjBfZHZuYV9zdHVk/aW9fMi5qcGcvNTEy/cHgtWm9lX0tyYXZp/dHpfMjAyMF9kdm5h/X3N0dWRpb18yLmpw/Zw" },
      { nome: "Paul Dano", foto: "https://imgs.search.brave.com/C8bHagaQKne9FeP2MiYkl47p80bzvJBK3zuvVNFSIoc/rs:fit:200:200:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL00v/TVY1Qk1qTXdNekUx/T1RjME9GNUJNbDVC/YW5CblhrRnRaVGN3/TURVMk5UZzBOd0BA/Ll9WMV8uanBn" }
    ],
    sinopse: "Batman investiga a corrupção em Gotham City enquanto persegue o Charada, um assassino mascarado que tem como alvo a elite da cidade.",
    image: "https://uauposters.com.br/media/catalog/product/cache/1/small_image/333x500/9df78eab33525d08d6e5fb8d27136e95/2/5/258820220222-uau-posters-the-batman-filmes-1.jpg",
    sessoes: ["24 OUT", "25 OUT", "26 OUT", "27 OUT"]
  },
  { 
    id: 2, 
    title: "SONIC 3", 
    format: "DIGITAL 2D",
    elenco: [
      { nome: "Jim Carrey", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jim" },
      { nome: "Ben Schwartz", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ben" },
      { nome: "Idris Elba", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Idris" }
    ],
    sinopse: "Sonic, Knuckles e Tails devem se reunir para enfrentar Shadow, um novo e poderoso adversário que surge buscando vingança.",
    image: "https://image.tmdb.org/t/p/w500/d8R0u49XYp8clveYgc9R09YI6Vf.jpg",
    sessoes: ["24 OUT", "25 OUT", "26 OUT"]
  }
]

watchEffect(() => {
  const encontrou = movies.find(m => m.id === Number(route.params.id))
  if (encontrou) {
    movie.value = encontrou
    sessaoSelecionada.value = encontrou.sessoes[0]
  }
})
</script>

<template>
  <div class="min-h-screen bg-[#060608] text-white font-sans">
    
    <header class="flex items-center justify-between p-6 bg-[#060608]/90 backdrop-blur-md sticky top-0 z-50">
      <div class="flex items-center gap-4">
        <span @click="router.push('/')" class="text-cyan-400 text-3xl cursor-pointer">←</span>
        <h1 class="text-2xl font-black text-cyan-400 italic uppercase tracking-tighter">CINE+</h1>
      </div>
      <div class="w-11 h-11 rounded-full border-2 border-cyan-400/50 p-0.5 overflow-hidden">
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kaio" class="w-full h-full rounded-full bg-zinc-800 object-cover">
      </div>
    </header>

    <div v-if="movie" class="p-6 md:p-20 flex flex-col md:flex-row gap-12 text-left">
      
      <div class="w-full md:w-[350px] aspect-[2/3] rounded-[40px] overflow-hidden border-2 border-cyan-400/20 shadow-[0_0_50px_rgba(34,211,238,0.15)] flex-shrink-0">
        <img :src="movie.image" class="w-full h-full object-cover">
      </div>

      <div class="flex-1 flex flex-col">
        
        <div class="mb-4"> <span class="bg-cyan-400 text-black text-[10px] font-black px-4 py-1.5 rounded-full uppercase inline-block shadow-[0_0_15px_rgba(34,211,238,0.5)] mb-2">
            {{ movie.format }}
          </span>
          <h1 class="text-6xl md:text-8xl font-black italic uppercase text-cyan-400 leading-[0.9] tracking-tighter">{{ movie.title }}</h1>
        </div>
        
        <div class="mb-6"> <h3 class="text-cyan-400 font-black uppercase text-[11px] mb-4 tracking-widest">Elenco Principal</h3>
          <div class="flex gap-6">
            <div v-for="ator in movie.elenco" :key="ator.nome" class="flex flex-col items-center gap-2 group">
              <div class="w-16 h-16 rounded-full border-2 border-cyan-400/40 overflow-hidden p-0.5 group-hover:border-cyan-400 transition-colors">
                <img :src="ator.foto" class="w-full h-full rounded-full bg-zinc-800">
              </div>
              <p class="text-[9px] font-bold uppercase text-zinc-300 text-center tracking-tight">{{ ator.nome }}</p>
            </div>
          </div>
        </div>

        <div class="mb-4"> <h3 class="text-cyan-400 font-black uppercase text-[11px] mb-1 tracking-widest">Sinopse</h3>
          <p class="text-zinc-300 text-sm leading-relaxed max-w-xl">{{ movie.sinopse }}</p>
        </div>

        <div class="space-y-3 pt-2"> <div class="space-y-2">
            <h3 class="text-cyan-400 font-black uppercase text-[11px] tracking-widest">Selecione a Data</h3>
            <div class="flex flex-wrap gap-2">
              <button v-for="s in movie.sessoes" :key="s" @click="sessaoSelecionada = s"
                :class="[
                  sessaoSelecionada === s 
                  ? 'bg-cyan-400 text-black shadow-[0_0_20px_rgba(34,211,238,0.4)] border-cyan-400' 
                  : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                ]"
                class="px-5 py-2.5 rounded-lg text-[10px] font-black uppercase border transition-all">
                {{ s }}
              </button>
            </div>
          </div>

          <button @click="router.push(`/assentos/${movie.id}`)" 
            class="bg-cyan-400 text-black px-16 py-5 rounded-2xl font-black uppercase text-xs tracking-widest shadow-[0_0_30px_rgba(34,211,238,0.3)] hover:scale-105 active:scale-95 transition-all w-full md:w-auto">
            Comprar Ingresso
          </button>
        </div>
      </div>
    </div>
  </div>
</template>