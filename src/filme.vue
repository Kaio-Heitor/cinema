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
    sinopse: "Após dois anos espreitando as ruas como Batman, Bruce Wayne se encontra nas profundezas mais sombrias de Gotham City. Com poucos aliados confiáveis, o vigilante solitário se estabelece como a personificação da vingança para a população.",
    image: "https://uauposters.com.br/media/catalog/product/cache/1/small_image/333x500/9df78eab33525d08d6e5fb8d27136e95/2/5/258820220222-uau-posters-the-batman-filmes-1.jpg",
    sessoes: ["24 OUT", "25 OUT", "26 OUT", "27 OUT"]
  },
  { 
    id: 2, 
    title: "Homem-Aranha ", 
    format: "DIGITAL 2D",
    elenco: [
      { nome: "Jim Carrey", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jim" },
      { nome: "Ben Schwartz", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ben" },
      { nome: "Idris Elba", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Idris" }
    ],
    sinopse: "Ao ser picado por uma aranha geneticamente modificada em uma demonstração científica, o jovem nerd Peter Parker ganha superpoderes. Inicialmente, ele pretende usá-los para ganhar dinheiro, adotando o nome de Homem-Aranha e se apresentando em lutas de exibição. Porém, ao presenciar o assassinato de seu tio Ben e sentir-se culpado, Peter decide não mais usar seus poderes para proveito próprio e sim para enfrentar o mal, tendo como seu primeiro grande desafio o psicótico Duende Verde.",
    image: "https://m.media-amazon.com/images/S/pv-target-images/4398b4f69fe976eeb6cad4f48cf7a22c5280b245a0e832150e4ef4108c0c66bd.jpg",
    sessoes: ["24 OUT", "25 OUT", "26 OUT"]
  },
  {
    id: 3, 
    title: "Hellraiser", 
    format: "IMAX 3D",
    elenco: [
      { nome: "Jamie Clayton", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jamie" },
      { nome: "Adriana Chechik", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Adriana" },
      { nome: "Brandon Flynn", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Brandon" }
    ],
    sinopse: "Após adquirir uma caixa de quebra-cabeça antiga, Riley e seu namorado são transportados para um labirinto de horror onde encontram os Cenobitas, seres interdimensionais que oferecem prazeres indescritíveis a um preço terrível.",
    image: "https://uauposters.com.br/media/catalog/product/cache/1/thumbnail/800x930/9df78eab33525d08d6e5fb8d27136e95/8/0/800820251110-uau-posters-hellraiser-terror-filmes.jpg",
    sessoes: ["24 OUT", "25 OUT", "26 OUT", "27 OUT", "28 OUT"]
  },
  {
    id: 4, 
    title: "Interstellar", 
    format: "IMAX 3D",
    elenco: [
      { nome: "Matthew McConaughey", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Matthew" },
      { nome: "Anne Hathaway", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anne" },
      { nome: "Jessica Chastain", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica" }
    ],
    sinopse: "Em um futuro próximo, a Terra está morrendo. Um grupo de exploradores liderados por Cooper é enviado através de um buraco de minhoca perto de Saturno para encontrar um novo lar para a humanidade.",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    sessoes: ["24 OUT", "25 OUT", "26 OUT ", "27 OUT ", "28 OUT", "29 OUT"] 
  },
  {
    id: 5, 
    title: "Doutor Estranho", 
    format: "DIGITAL 2D",
    elenco: [
      { nome: "Benedict Cumberbatch", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Benedict" },
      { nome: "Chiwetel Ejiofor", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chiwetel" },
      { nome: "Rachel McAdams", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel" }, 
    ],
    sinopse: "Após um acidente de carro destruir suas mãos, o arrogante cirurgião Dr. Stephen Strange busca cura e acaba descobrindo o mundo oculto da magia e das dimensões alternativas.",
    image: "https://www.papodecinema.com.br/wp-content/uploads/2016/05/20160510-doutor-estranho-papo-de-cinema-01.webp",
    sessoes: ["24 OUT", "25 OUT", "26 OUT", "27 OUT ", "28 OUT", "29 OUT", "30 OUT"]
  },
  {
    id: 6,
    title: "Homem de Ferro",
    format: "IMAX 3D",
    elenco: [
      { nome: "Robert Downey Jr.", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert" },
      { nome: "Gwyneth Paltrow", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Gwyneth" },
      { nome: "Jeff Bridges", foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jeff" }
  ],
  sinopse: "Tony Stark, um bilionário industrial e mestre engenheiro, constrói uma armadura tecnologicamente avançada para combater o crime após ser mantido refém.",
  image: "https://m.media-amazon.com/images/S/pv-target-images/136bfedaefe209e50d9267664f50059e3de80d64e74d8e61078f7cb11dd87b16.jpg",
  sessoes: ["24 OUT", "25 OUT", "26 OUT", "27 OUT", "28 OUT"]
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
      
      <div class="w-full md:w-87.5 aspect-2/3 rounded-[40px] overflow-hidden border-2 border-cyan-400/20 shadow-[0_0_50px_rgba(34,211,238,0.15)] shrink-0">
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