<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

// Função para simular o logout
const handleLogout = () => {
  // Aqui você poderia limpar tokens de autenticação se houvesse
  router.push('/')
}
</script>

<template>
  <div class="min-h-screen bg-[#0d0d0f] text-white font-sans animate-in pb-32">
    
    <header class="p-6 flex items-center justify-between sticky top-0 z-50 bg-[#0d0d0f]/90 backdrop-blur-md">
      <div class="text-cyan-400 text-2xl cursor-pointer" @click="router.back()">←</div>
      <h1 class="text-3xl font-black text-cyan-400 italic tracking-tighter uppercase">CINE+</h1>
      <div class="w-10 h-10 rounded-full overflow-hidden border-2 border-cyan-400 p-0.5">
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kaio" class="w-full h-full rounded-full bg-zinc-800">
      </div>
    </header>

    <div class="px-6 flex flex-col items-center">
      
      <div class="relative mt-8">
        <div class="absolute inset-0 bg-cyan-400/30 blur-2xl rounded-full"></div>
        <div class="relative w-40 h-40 rounded-full border-4 border-cyan-400 p-1 shadow-[0_0_30px_rgba(34,211,238,0.2)]">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kaio" class="w-full h-full rounded-full bg-zinc-900 object-cover">
          <div class="absolute bottom-2 right-2 bg-cyan-400 text-black w-8 h-8 rounded-full flex items-center justify-center border-4 border-[#0d0d0f]">
            <span class="text-xs font-bold">✓</span>
          </div>
        </div>
      </div>

      <h2 class="mt-6 text-3xl font-black tracking-tight">Maurício</h2>
      <p class="text-zinc-500 text-sm font-medium mt-1">Membro Premium</p>

      <div class="grid grid-cols-2 gap-4 w-full mt-10">
        <div class="bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl text-center">
          <div class="text-3xl font-black text-cyan-400">124</div>
          <div class="text-[10px] text-zinc-500 font-black uppercase tracking-widest mt-1">Filmes Assistidos</div>
        </div>
        <div class="bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl text-center">
          <div class="text-3xl font-black text-purple-400">2,850</div>
          <div class="text-[10px] text-zinc-500 font-black uppercase tracking-widest mt-1">Cine Points</div>
        </div>
      </div>

      <div class="w-full mt-10 space-y-4">
        <p class="text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] ml-2">Account & Activity</p>
        
        <div class="bg-zinc-900/40 border border-zinc-800/50 rounded-3xl overflow-hidden">
          <div class="flex items-center justify-between p-5 border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors cursor-pointer">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-cyan-400">🎫</div>
              <span class="font-bold text-zinc-200">Ingressos comprados</span>
            </div>
            <span class="text-zinc-600 text-xl">›</span>
          </div>

          <div class="flex items-center justify-between p-5 hover:bg-zinc-800/30 transition-colors cursor-pointer">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-cyan-400">💳</div>
              <span class="font-bold text-zinc-200">Formas de pagamento</span>
            </div>
            <span class="text-zinc-600 text-xl">›</span>
          </div>
        </div>

        <div class="bg-zinc-900/40 border border-zinc-800/50 rounded-3xl p-5 flex items-center justify-between hover:bg-zinc-800/30 cursor-pointer">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400">⚙️</div>
            <span class="font-bold text-zinc-200">Configurações</span>
          </div>
          <span class="text-zinc-600 text-xl">›</span>
        </div>

        <button 
          @click="handleLogout"
          class="w-full mt-6 border-2 border-red-500/20 bg-red-500/5 p-5 rounded-3xl flex items-center justify-center gap-3 text-red-500 font-black uppercase tracking-widest hover:bg-red-500/10 transition-all active:scale-95"
        >
          Sair
        </button>
      </div>

    </div>


  </div>
</template>

<style scoped>
.animate-in { animation: fadeIn 0.4s ease-out; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

/* Garantir que a barra de rolagem não apareça */
.min-h-screen {
  scrollbar-width: none;
}
.min-h-screen::-webkit-scrollbar {
  display: none;
}
</style>