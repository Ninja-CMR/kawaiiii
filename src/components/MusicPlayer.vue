<template>
  <div class="fixed bottom-6 left-6 z-[60] flex items-center gap-3">
    <button 
      @click="toggleMusic"
      class="w-12 h-12 bg-white/60 border-4 border-white backdrop-blur-sm rounded-xl shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all group overflow-hidden"
      :title="isPlaying ? 'Pause' : 'Play Music'"
    >
      <!-- Pixelized Music Icons -->
      <div v-if="isPlaying" class="relative w-6 h-6 flex items-center justify-center">
        <div class="w-1 h-4 bg-[#FFB7C5] mx-0.5 animate-pulse"></div>
        <div class="w-1 h-5 bg-[#FFB7C5] mx-0.5 animate-pulse delay-75"></div>
        <div class="w-1 h-3 bg-[#FFB7C5] mx-0.5 animate-pulse delay-150"></div>
      </div>
      <div v-else class="text-[#5D4037] text-xl transform translate-x-0.5">▶️</div>
      
      <!-- Hover Shine -->
      <div class="absolute inset-0 bg-white/40 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
    </button>

    <div v-if="isPlaying" class="bg-white/40 border-4 border-white backdrop-blur-sm px-4 py-2 rounded-xl text-[8px] text-[#5D4037] font-silkscreen uppercase tracking-tighter animate-fade-in">
      Now Playing ✨
    </div>

    <audio ref="audioRef" loop>
      <source :src="musicUrl" type="audio/mpeg">
    </audio>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import musicUrl from '../assets/J-One (31122025) - Arrêt de la chaîne à 22h (mp3cut.net).mp3'

const isPlaying = ref(false)
const audioRef = ref(null)

const toggleMusic = () => {
  if (!audioRef.value) return

  if (isPlaying.value) {
    audioRef.value.pause()
  } else {
    audioRef.value.play().catch(err => {
      console.error("Audio playback error:", err)
      alert("Senpai, clique encore pour la musique ! (Autoplay blocked)")
    })
  }
  isPlaying.value = !isPlaying.value
}

// Optional: Try to resume if user interacted before
onMounted(() => {
  // Most browsers won't allow this without direct interaction
})
</script>

<style scoped>
@keyframes fade-in {
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
}
.animate-fade-in {
  animation: fade-in 0.5s ease-out;
}
</style>
