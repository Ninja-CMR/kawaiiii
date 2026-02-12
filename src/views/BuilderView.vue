<template>
  <div class="min-h-screen bg-[#FFD1DC] p-4 md:p-8 flex flex-col items-center">
    <!-- Floating kawaii elements -->
    <div class="fixed top-10 left-10 text-3xl animate-bounce">✨</div>
    <div class="fixed top-20 right-10 text-2xl animate-pulse">💖</div>
    <div class="fixed bottom-10 left-20 text-3xl animate-bounce delay-700">🌸</div>

    <header class="mb-8 text-center">
      <h1 class="font-pixel text-2xl text-white drop-shadow-[2px_2px_0_rgba(0,0,0,0.2)]">VOTRE BOUQUET KAWAII</h1>
    </header>

    <div class="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      
      <!-- Visualizer Section -->
      <section class="bg-white/40 border-4 border-white rounded-[2rem] p-6 shadow-xl order-1 lg:order-1 flex flex-col items-center overflow-visible">
        <BouquetVisualizer />
        
        <div class="mt-8 w-full">
          <div class="flex justify-between items-center mb-2">
            <label class="font-silkscreen font-bold text-[#5D4037] uppercase tracking-tighter">PETIT MOT DOUX :</label>
            <button 
              @click="store.generatePoem"
              class="font-pixel text-[8px] bg-[#FFB7C5] text-white px-3 py-2 rounded-lg hover:scale-105 active:scale-95 transition-all shadow-md"
            >
              MAGIE ✨
            </button>
          </div>
          <textarea 
            v-model="store.message"
            placeholder="Konnichiwa! I love you..."
            class="w-full h-24 p-4 rounded-xl border-4 border-[#FFB7C5] focus:border-[#5D4037] focus:outline-none bg-white/80 font-silkscreen resize-none text-sm transition-all"
          ></textarea>
        </div>
      </section>

      <!-- Selection Section -->
      <section class="space-y-6 order-2 lg:order-2">
        <!-- Vases Selection -->
        <div class="bg-white/60 border-4 border-white rounded-[2rem] p-6 shadow-md">
          <h2 class="font-pixel text-[10px] text-[#5D4037] mb-4">STEP 1: VASE KAWAII</h2>
          <div class="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            <div 
              v-for="vase in vases" 
              :key="vase.id"
              class="flex-shrink-0 w-20 h-20 rounded-xl border-4 transition-all cursor-pointer p-2 flex items-center justify-center bg-white"
              :class="store.selectedVase.id === vase.id ? 'border-[#FFB7C5] scale-110 shadow-lg' : 'border-transparent hover:border-[#FFD1DC]'"
              @click="store.setVase(vase)"
            >
              <PixelVase :type="vase.type" layer="back" class="scale-150" />
            </div>
          </div>
        </div>

        <!-- Flowers Selection -->
        <div class="bg-white/60 border-4 border-white rounded-[2rem] p-6 shadow-md">
          <h2 class="font-pixel text-[10px] text-[#5D4037] mb-4">STEP 2: FLEURS PIXEL</h2>
          <div class="grid grid-cols-4 gap-3">
            <button 
              v-for="flower in availableFlowers" 
              :key="flower.name + flower.color"
              class="group relative flex flex-col items-center gap-2 p-2 rounded-xl hover:bg-white/40 transition-all border-b-4 border-transparent hover:border-[#FFB7C5]"
              @click="store.addFlower(flower)"
            >
              <div class="w-14 h-14 bg-white rounded-lg p-1 shadow-sm transition-transform group-active:scale-95 flex items-center justify-center">
                <PixelFlower :type="flower.type" :color="flower.color" />
              </div>
            </button>
          </div>
        </div>

        <!-- Pets Selection -->
        <div class="bg-white/60 border-4 border-white rounded-[2rem] p-6 shadow-md">
          <h2 class="font-pixel text-[10px] text-[#5D4037] mb-4">STEP 3: AMIS KAWAII</h2>
          <div class="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            <button 
              v-for="pet in availablePets" 
              :key="pet.type + pet.color"
              class="flex-shrink-0 w-16 h-16 rounded-xl border-4 border-transparent hover:border-[#FFB7C5] transition-all p-2 bg-white flex items-center justify-center"
              @click="store.addPet(pet)"
            >
              <PixelPet :type="pet.type" :color="pet.color" />
            </button>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex flex-col sm:flex-row gap-4 justify-between items-center px-2">
          <button @click="store.resetBouquet" class="font-pixel text-[8px] text-white bg-red-400 px-4 py-2 rounded-lg hover:bg-red-500 transition-colors">
            REFRESH
          </button>
          <router-link to="/preview" class="font-pixel text-[10px] bg-[#FFB7C5] text-white px-6 py-4 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all">
            GO PREVIEW!
          </router-link>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { useBouquetStore } from '../stores/bouquet'
import BouquetVisualizer from '../components/BouquetVisualizer.vue'
import PixelFlower from '../components/PixelFlower.vue'
import PixelVase from '../components/PixelVase.vue'
import PixelPet from '../components/PixelPet.vue'

const store = useBouquetStore()

const vases = [
  { id: 1, name: 'Pixel Pink', type: 'classic' },
  { id: 2, name: 'Roundie', type: 'round' },
  { id: 3, name: 'Tall Boy', type: 'tall' },
  { id: 4, name: 'Hearty', type: 'heart' },
  { id: 5, name: 'Blue Sky', type: 'blue' },
]

const availableFlowers = [
  { type: 'rose', name: 'Red', color: 'red' },
  { type: 'rose', name: 'Pink', color: 'pink' },
  { type: 'sakura', name: 'Sakura', color: 'pink' },
  { type: 'sakura', name: 'White', color: 'white' },
  { type: 'tulip', name: 'Purple', color: 'purple' },
  { type: 'tulip', name: 'Yellow', color: 'yellow' },
  { type: 'daisy', name: 'Yellow', color: 'yellow' },
  { type: 'daisy', name: 'White', color: 'white' },
  { type: 'rose', name: 'Black', color: 'black' },
  { type: 'sakura', name: 'Blue', color: 'blue' },
  { type: 'tulip', name: 'Cyan', color: 'cyan' },
  { type: 'daisy', name: 'Orange', color: 'orange' },
]

const availablePets = [
  { type: 'cat', color: 'white' },
  { type: 'cat', color: 'ginger' },
  { type: 'dog', color: 'brown' },
  { type: 'bear', color: 'brown' },
  { type: 'heart', color: 'pink' },
]
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
