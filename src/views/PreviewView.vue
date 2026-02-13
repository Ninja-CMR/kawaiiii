<template>
  <div class="min-h-screen bg-[#FFD1DC] p-4 md:p-12 flex flex-col items-center justify-center">
    <!-- Floating kawaii elements -->
    <div class="fixed top-5 left-5 text-4xl animate-bounce">✨</div>
    <div class="fixed bottom-5 right-5 text-4xl animate-bounce delay-500">🌸</div>

    <div class="w-full max-w-2xl bg-white/40 border-8 border-white rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden text-center">
      
      <h2 class="font-pixel text-xl text-white drop-shadow-md mb-8">KAWAII RESULT!</h2>
      
      <!-- Capture Area -->
      <div ref="captureArea" class="mb-12 p-8 bg-white/20 rounded-3xl inline-block border-4 border-white/50 relative overflow-visible">
        <div class="pointer-events-none w-[300px] h-[300px] flex items-center justify-center mx-auto">
          <BouquetVisualizer />
        </div>
        <div v-if="store.message" class="mt-8 bg-white/90 p-4 rounded-xl border-4 border-dashed border-[#FFB7C5] relative z-50 max-w-[300px] mx-auto">
           <p class="font-silkscreen text-sm text-[#5D4037] uppercase tracking-tighter">"{{ store.message }}"</p>
        </div>
      </div>

      <div class="flex flex-col gap-4 max-w-sm mx-auto">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button 
            @click="saveAsImage" 
            class="font-pixel text-[8px] bg-[#FFB7C5] text-white px-4 py-4 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all border-b-4 border-[#F4ACB7] flex flex-col items-center gap-1"
            :disabled="isSaving"
          >
            <span>{{ isSaving ? 'SAVING...' : '1. SAVE PNG ✨' }}</span>
            <span class="text-[6px] opacity-80">(DOWNLOAD FIRST)</span>
          </button>
          
          <button 
            @click="shareToWhatsApp" 
            class="font-pixel text-[8px] bg-[#25D366] text-white px-4 py-4 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all border-b-4 border-[#128C7E] flex flex-col items-center gap-1"
          >
            <span>2. WHATSAPP 📱</span>
            <span class="text-[6px] opacity-80">(JOIN PNG MANUALLY)</span>
          </button>
        </div>

        <div class="bg-white/60 p-3 rounded-xl border-2 border-dashed border-[#FFB7C5] mb-2">
          <p class="font-silkscreen text-[7px] text-[#5D4037] leading-relaxed">
            ✨ Senpai! Télécharge d'abord ton image (Bouton 1), puis partage le message (Bouton 2) en joignant ton fichier ! 💖
          </p>
        </div>

        <router-link to="/builder" class="font-pixel text-[8px] bg-white text-[#FFB7C5] border-4 border-[#FFB7C5] px-4 py-4 rounded-xl hover:bg-[#FFB7C5] hover:text-white transition-all text-center">
          EDIT BOUQUET
        </router-link>
      </div>

      <p class="mt-6 font-silkscreen text-[10px] text-[#5D4037] opacity-60 uppercase">Partage ton amour, pixel par pixel ~</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { toPng } from 'html-to-image'
import { useBouquetStore } from '../stores/bouquet'
import BouquetVisualizer from '../components/BouquetVisualizer.vue'

const store = useBouquetStore()
const captureArea = ref(null)
const isSaving = ref(false)

const saveAsImage = async () => {
  if (!captureArea.value) return
  isSaving.value = true
  
  try {
    const dataUrl = await toPng(captureArea.value, {
      backgroundColor: '#FFD1DC',
      style: {
        transform: 'scale(1)',
      }
    })
    
    const link = document.createElement('a')
    link.download = `kawaii-bouquet-${Date.now()}.png`
    link.href = dataUrl
    link.click()
  } catch (error) {
    console.error('Error saving image:', error)
    alert("Oups ! Petit bug de pixels...")
  } finally {
    isSaving.value = false
  }
}

const shareToWhatsApp = () => {
  const text = `🌸 *Mon Bouquet Kawaii* 🌸\n\n"${store.message}"\n\n✨ _Regarde ce que j'ai créé pour toi ! J'ai attaché l'image juste au-dessus !_ 💖\n\nFait avec amour sur Kawaii Bouquet Pixels 🎮✨`
  const url = `https://wa.me/?text=${encodeURIComponent(text)}`
  window.open(url, '_blank')
}
</script>

<style scoped>
/* Any additional preview styles */
</style>
