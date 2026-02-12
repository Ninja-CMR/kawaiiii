<template>
  <div class="relative h-screen flex items-center justify-center overflow-hidden bg-[#FFD1DC]">
    <!-- Floating kawaii elements -->
    <div class="fixed top-20 left-10 text-5xl animate-bounce">✨</div>
    <div class="fixed bottom-20 right-10 text-4xl animate-pulse">💖</div>
    <div class="fixed top-10 right-20 text-3xl animate-bounce delay-300">🌸</div>

    <div class="text-center z-10 p-12 bg-white/40 border-8 border-white rounded-[3rem] shadow-2xl max-w-lg mx-4 animate-float">
      <h1 class="font-pixel text-4xl text-white drop-shadow-[4px_4px_0_rgba(0,0,0,0.1)] mb-8 leading-tight">KAWAII PIXELS</h1>
      <p class="font-silkscreen text-lg text-[#5D4037] mb-12 uppercase tracking-tighter font-bold">
        Crée ton bouquet magique pour ta moitié, senpai !
      </p>
      
      <div class="flex flex-col gap-4">
        <router-link to="/builder" class="font-pixel text-sm bg-[#FFB7C5] text-white px-8 py-6 rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all inline-block border-b-8 border-[#F4ACB7]">
          {{ hasSavedBouquet ? 'CONTINUE WORK ✨' : 'START CREATING !' }}
        </router-link>
        
        <button v-if="hasSavedBouquet" @click="resetAndStart" class="font-silkscreen text-[10px] text-[#5D4037] opacity-60 hover:opacity-100 uppercase underline">
          Recommencer à zéro
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useBouquetStore } from '../stores/bouquet'

const store = useBouquetStore()
const router = useRouter()

const hasSavedBouquet = computed(() => {
  return store.addedFlowers.length > 0 || store.addedPets.length > 0
})

const resetAndStart = () => {
  if (confirm("Effacer ton bouquet actuel, senpai ?")) {
    store.resetBouquet()
    router.push('/builder')
  }
}
</script>

<style scoped>
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}
.animate-float {
  animation: float 5s ease-in-out infinite;
}
</style>
