<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const carregando = ref(false)

const backgroundStyle = ref({
  backgroundImage: `
    radial-gradient(circle at 50% -20%, #003543 0%, transparent 50%),
    radial-gradient(circle at 0% 100%, #131313 0%, transparent 40%)
  `,
})

const handleMouseMove = (e) => {
  const x = (e.clientX / window.innerWidth) * 100
  const y = (e.clientY / window.innerHeight) * 100

  backgroundStyle.value = {
    backgroundImage: `
      radial-gradient(circle at ${x}% ${y}%, #00d1ff10 0%, transparent 40%),
      radial-gradient(circle at 50% -20%, #003543 0%, transparent 50%),
      radial-gradient(circle at 0% 100%, #131313 0%, transparent 40%)
    `,
  }
}

async function login() {
  carregando.value = true

  try {
    const resposta = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: email.value,
        senha: password.value
      })
    })

    if (!resposta.ok) {
      alert('E-mail ou senha incorretos!')
      return
    }

    const dados = await resposta.json()

    localStorage.setItem('usuarioLogado', JSON.stringify(dados.usuario))

    alert('Login realizado com sucesso!')
    router.push('/')
  } catch (erro) {
    alert('Erro ao conectar com o servidor. Verifique se o backend está rodando.')
    console.log(erro)
  } finally {
    carregando.value = false
  }
}
</script>

<template>
  <div
    class="min-h-screen flex items-center justify-center bg-[#0e0e0e]"
    :style="backgroundStyle"
    @mousemove="handleMouseMove"
  >
    <div class="glass-panel p-8 rounded-2xl w-full max-w-md">
      <h1 class="text-cyan-400 font-black text-4xl italic text-center tracking-tighter uppercase leading-none mb-8">
        CINE+
      </h1>

      <form class="space-y-5" @submit.prevent="login">
        <input
          v-model="email"
          type="email"
          placeholder="Email"
          required
          class="w-full p-4 rounded-lg bg-white/5 border border-white/10 text-white outline-none focus:border-cyan-400"
        />

        <div class="relative">
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="Senha"
            required
            class="w-full p-4 rounded-lg bg-white/5 border border-white/10 text-white outline-none focus:border-cyan-400"
          />

          <button
            type="button"
            class="absolute right-4 top-1/2 -translate-y-1/2 text-cyan-400 text-sm"
            @click="showPassword = !showPassword"
          >
            {{ showPassword ? 'Ocultar' : 'Mostrar' }}
          </button>
        </div>

        <button
          type="submit"
          :disabled="carregando"
          class="w-full bg-cyan-400 text-black font-bold py-4 rounded-lg disabled:opacity-50"
        >
          {{ carregando ? 'Entrando...' : 'Login' }}
        </button>
      </form>

      <p class="text-center mt-6 text-zinc-400">
        Não tem conta?
        <RouterLink to="/cadastro" class="text-cyan-400 font-bold">
          Criar conta
        </RouterLink>
      </p>
    </div>
  </div>
</template>

<style scoped>
.glass-panel {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
}
</style>