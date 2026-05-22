<template>
  <main class="min-h-screen bg-[#0d0d0f] flex items-center justify-center p-6 text-white">
    <section
      class="w-full max-w-md bg-zinc-900/60 border border-zinc-800 rounded-3xl p-8 shadow-[0_0_30px_rgba(34,211,238,0.15)]"
    >
      <div class="text-center mb-8">
        <h1 class="text-2xl font-black text-cyan-400 italic tracking-tighter uppercase leading-none">
          CINE+
        </h1>
        <p class="text-zinc-400 mt-3">
          Crie sua conta para comprar ingressos.
        </p>
      </div>

      <form @submit.prevent="criarConta" class="space-y-4">
        <div>
          <label class="block mb-2 font-semibold text-zinc-300">Nome completo</label>
          <input
            v-model="nome"
            type="text"
            placeholder="Digite seu nome"
            required
            class="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label class="block mb-2 font-semibold text-zinc-300">E-mail</label>
          <input
            v-model="email"
            type="email"
            placeholder="Digite seu e-mail"
            required
            class="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label class="block mb-2 font-semibold text-zinc-300">Senha</label>
          <input
            v-model="senha"
            type="password"
            placeholder="Crie uma senha"
            required
            class="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label class="block mb-2 font-semibold text-zinc-300">Confirmar senha</label>
          <input
            v-model="confirmarSenha"
            type="password"
            placeholder="Confirme sua senha"
            required
            class="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <button
          type="submit"
          :disabled="carregando"
          class="w-full bg-cyan-400 text-black font-black py-3 rounded-xl uppercase tracking-wider hover:bg-cyan-300 transition disabled:opacity-50"
        >
          {{ carregando ? 'Cadastrando...' : 'Cadastrar' }}
        </button>
      </form>

      <p class="text-center mt-6 text-zinc-400">
        Já tem conta?
        <RouterLink to="/login" class="text-cyan-400 font-bold hover:text-cyan-300">
          Entrar
        </RouterLink>
      </p>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const nome = ref('')
const email = ref('')
const senha = ref('')
const confirmarSenha = ref('')
const carregando = ref(false)

async function criarConta() {
  if (senha.value !== confirmarSenha.value) {
    alert('As senhas não são iguais!')
    return
  }

  carregando.value = true

  try {
    const resposta = await fetch('http://localhost:3000/api/usuarios', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        nome: nome.value,
        email: email.value,
        senha: senha.value
      })
    })

    if (!resposta.ok) {
      alert('Erro ao criar conta. Verifique se o e-mail já está cadastrado.')
      return
    }

    alert('Conta criada com sucesso!')
    router.push('/')
  } catch (erro) {
    alert('Erro ao conectar com o servidor. Verifique se o backend está rodando.')
    console.log(erro)
  } finally {
    carregando.value = false
  }
}
</script>