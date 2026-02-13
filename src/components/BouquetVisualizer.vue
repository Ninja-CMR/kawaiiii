<template>
  <div 
    ref="containerRef"
    class="relative w-full max-w-[400px] aspect-[1/1] mx-auto flex items-end justify-center perspective-1000 overflow-visible select-none"
    @mousemove="handleMouseMove"
    @touchmove="handleTouchMove"
    @mouseup="handleMouseUp"
    @touchend="handleMouseUp"
    @mouseleave="handleMouseUp"
  >
    
    <!-- Vase Background Layer -->
    <div class="absolute z-10 w-3/4 bottom-0 transition-all duration-700 transform pointer-events-none">
      <PixelVase :type="store.selectedVase.type" layer="back" />
    </div>

    <!-- Flowers Layer -->
    <div class="absolute inset-0 z-20 pointer-events-none flex items-end justify-center">
      <div class="relative w-full h-full mb-12">
        <TransitionGroup 
          name="flower-pop" 
          @after-enter="onFlowerAdded"
        >
          <div 
            v-for="flower in store.addedFlowers" 
            :key="flower.id"
            class="absolute w-24 h-24 pointer-events-auto cursor-grab active:cursor-grabbing flex items-center justify-center transform-gpu hover:scale-110"
            :class="{ 
              'no-transition': draggingItem?.id === flower.id,
              'transition-transform duration-300': draggingItem?.id !== flower.id,
              'z-50': draggingItem?.id === flower.id
            }"
            :style="flower.style"
            @mousedown.stop="(e) => startDrag(e, flower, 'flower')"
            @touchstart.stop="(e) => startDrag(e, flower, 'flower')"
            @click.stop="handleItemClick(flower.id, 'flower')"
          >
            <PixelFlower :type="flower.type" :color="flower.color" />
          </div>
        </TransitionGroup>
      </div>
    </div>

    <!-- Vase Foreground Layer -->
    <div class="absolute z-30 w-3/4 bottom-0 pointer-events-none transform">
      <PixelVase :type="store.selectedVase.type" layer="front" />
    </div>

    <!-- Pets Layer -->
    <div class="absolute inset-x-0 bottom-0 top-0 pointer-events-none z-40 overflow-visible">
      <TransitionGroup name="pet-pop">
        <div 
          v-for="pet in store.addedPets" 
          :key="pet.id"
          class="absolute pointer-events-auto cursor-grab active:cursor-grabbing flex items-center justify-center transform-gpu hover:scale-110"
          :class="{ 
            'no-transition': draggingItem?.id === pet.id,
            'transition-transform duration-300': draggingItem?.id !== pet.id,
            'z-50': draggingItem?.id === pet.id
          }"
          :style="pet.style"
          @mousedown.stop="(e) => startDrag(e, pet, 'pet')"
          @touchstart.stop="(e) => startDrag(e, pet, 'pet')"
          @click.stop="handleItemClick(pet.id, 'pet')"
        >
          <PixelPet :type="pet.type" :color="pet.color" />
        </div>
      </TransitionGroup>
    </div>

    <!-- Sparkles -->
    <div class="absolute inset-0 pointer-events-none overflow-visible z-50">
      <div 
        v-for="particle in particles" 
        :key="particle.id"
        class="absolute w-2 h-2 bg-yellow-200 rounded-full"
        :style="particle.style"
      ></div>
    </div>

    <!-- Hints -->
    <div v-if="store.addedFlowers.length === 0 && store.addedPets.length === 0" class="absolute top-1/4 left-0 right-0 text-center animate-bounce z-40">
      <p class="text-white drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)] font-pixel text-[10px] leading-tight px-4 uppercase">
        ✨ AJOUTE DES FLEURS & DES AMIS ! ✨
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useBouquetStore } from '../stores/bouquet'
import PixelFlower from './PixelFlower.vue'
import PixelVase from './PixelVase.vue'
import PixelPet from './PixelPet.vue'

const store = useBouquetStore()
const particles = ref([])
const containerRef = ref(null)

const draggingItem = ref(null)
const moveThreshold = 3 // Lowered for more sensitivity
let hasMovedSignificant = false

const startDrag = (event, item, type) => {
  const clientX = event.clientX || (event.touches ? event.touches[0].clientX : 0)
  const clientY = event.clientY || (event.touches ? event.touches[0].clientY : 0)
  
  hasMovedSignificant = false
  
  draggingItem.value = {
    id: item.id,
    type,
    startX: clientX,
    startY: clientY,
    initialLeft: parseFloat(item.style.left),
    initialBottom: parseFloat(item.style.bottom)
  }
}

const handleMouseMove = (event) => {
  if (!draggingItem.value) return
  updatePosition(event.clientX, event.clientY)
}

const handleTouchMove = (event) => {
  if (!draggingItem.value) return
  // Prevent scrolling while dragging on mobile
  if (event.cancelable) event.preventDefault() 
  updatePosition(event.touches[0].clientX, event.touches[0].clientY)
}

const updatePosition = (clientX, clientY) => {
  if (!draggingItem.value) return
  
  const deltaX = clientX - draggingItem.value.startX
  const deltaY = clientY - draggingItem.value.startY
  
  if (Math.abs(deltaX) > moveThreshold || Math.abs(deltaY) > moveThreshold) {
    hasMovedSignificant = true
  }

  const containerRect = containerRef.value.getBoundingClientRect()
  
  const percentDeltaX = (deltaX / containerRect.width) * 100
  const percentDeltaY = (deltaY / containerRect.height) * 100
  
  const newLeft = draggingItem.value.initialLeft + percentDeltaX
  const newBottom = draggingItem.value.initialBottom - percentDeltaY
  
  if (draggingItem.value.type === 'flower') {
    store.updateFlowerPosition(draggingItem.value.id, newLeft, newBottom)
  } else {
    store.updatePetPosition(draggingItem.value.id, newLeft, newBottom)
  }
}

const handleMouseUp = () => {
  draggingItem.value = null
}

const handleItemClick = (id, type) => {
  if (!hasMovedSignificant) {
    if (type === 'flower') {
      store.removeFlower(id)
    } else {
      store.removePet(id)
    }
  }
}

const onFlowerAdded = () => {
  for (let i = 0; i < 8; i++) {
    const id = Date.now() + i
    const particle = {
      id,
      style: {
        left: `${40 + Math.random() * 20}%`,
        top: `${30 + Math.random() * 20}%`,
        transform: `translate(${(Math.random()-0.5)*100}px, ${(Math.random()-0.5)*100}px) scale(0)`,
        transition: 'all 0.8s ease-out',
        opacity: 1
      }
    }
    particles.value.push(particle)
    
    setTimeout(() => {
      const idx = particles.value.findIndex(p => p.id === id)
      if (idx !== -1) {
        particles.value[idx].style.transform = `translate(${(Math.random()-0.5)*300}px, ${(Math.random()-0.5)*300}px) scale(2)`
        particles.value[idx].style.opacity = 0
      }
    }, 50)
    
    setTimeout(() => {
      particles.value = particles.value.filter(p => p.id !== id)
    }, 1000)
  }
}
</script>

<style scoped>
.flower-pop-enter-active, .pet-pop-enter-active {
  transition: all 0.6s cubic-bezier(0.68, -0.6, 0.32, 1.6);
}
.flower-pop-leave-active, .pet-pop-leave-active {
  transition: all 0.3s ease-in;
}
.flower-pop-enter-from, .pet-pop-enter-from {
  opacity: 0;
  transform: scale(0) translateY(-100px) rotate(180deg);
}
.pet-pop-enter-from {
  transform: scale(0) translateY(50px);
}
.flower-pop-leave-to, .pet-pop-leave-to {
  opacity: 0;
  transform: scale(0) translateY(100px);
}

.cursor-grab {
  cursor: grab;
}
.cursor-grabbing {
  cursor: grabbing;
}

.no-transition {
  transition: none !important;
}
</style>
