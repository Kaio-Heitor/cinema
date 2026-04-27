<script setup>
</script>

<template>
  <div class="min-h-screen bg-[#060608] text-white font-sans overflow-x-hidden">
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<style>
body { margin: 0; background-color: #060608; overflow-x: hidden; }
::-webkit-scrollbar { display: none; }

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.fade-enter-from { opacity: 0; transform: translateY(10px); }
.fade-leave-to { opacity: 0; transform: translateY(-10px); }
</style>