<template>
  <svg 
    viewBox="0 0 32 32" 
    xmlns="http://www.w3.org/2000/svg" 
    class="pixel-vase"
    :style="{ filter: layer === 'front' ? 'drop-shadow(0 0 5px rgba(255,255,255,0.5))' : '' }"
  >
    <rect 
      v-for="(pixel, i) in pixels" 
      :key="i"
      :x="pixel.x" :y="pixel.y"
      width="1.1" height="1.1"
      :fill="pixel.color"
      :opacity="layer === 'front' ? 0.4 : 1"
    />
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  type: { type: String, default: 'classic' },
  layer: { type: String, default: 'back' } // 'back' or 'front'
})

const pixels = computed(() => {
  const result = []
  const mainColor = props.type === 'blue' ? '#b3e5fc' : '#ffb7c5'
  const accentColor = props.type === 'blue' ? '#81d4fa' : '#ff8fa3'
  
  const centerX = 16

  for (let y = 8; y < 30; y++) {
    let width = 6
    if (props.type === 'classic') {
      if (y > 12 && y < 25) width = 14
      if (y >= 25) width = 10
    } else if (props.type === 'round') {
      const radius = 9
      const dist = Math.abs(y - 20)
      if (y < 12) width = 6
      else width = Math.sqrt(Math.max(0, radius*radius - dist*dist)) * 2
    } else if (props.type === 'tall') {
      width = 7
      if (y < 10) width = 5
    } else if (props.type === 'heart') {
      if (y < 12) width = 5
      else {
          // simple heart-ish base
          width = (y < 22) ? (y - 5) : (35 - y)
          width = Math.min(16, width)
      }
    }
    
    for (let x = Math.floor(centerX - width/2); x < Math.ceil(centerX + width/2); x++) {
      let color = mainColor
      if (x === Math.floor(centerX - width/2)) color = accentColor
      if (x === Math.floor(centerX - width/4) && y > 15 && y < 22) color = '#fff'
      result.push({ x, y, color })
    }
  }
  return result
})
</script>

<style scoped>
.pixel-vase {
  shape-rendering: crispedges;
  width: 100%;
}
</style>
