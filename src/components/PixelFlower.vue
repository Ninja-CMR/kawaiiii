<template>
  <svg 
    viewBox="0 0 16 16" 
    xmlns="http://www.w3.org/2000/svg" 
    class="pixel-art"
    :class="animationClass"
  >
    <!-- Pixel rendering -->
    <g v-for="(row, y) in pixelData" :key="y">
      <rect 
        v-for="(color, x) in row" 
        :key="x"
        v-if="color !== '.'"
        :x="x" 
        :y="y" 
        width="1.1" 
        height="1.1" 
        :fill="getColor(color)"
      />
    </g>
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  type: { type: String, default: 'rose' },
  color: { type: String, default: 'pink' }
})

const layouts = {
  rose: [
    "....RRRR....",
    "...RRRRRR...",
    "..RRRRRRRR..",
    "..RRRRRRRR..",
    "...RRRRRR...",
    "....RRRR....",
    ".....SS.....",
    ".....SS.....",
    "....SSS.....",
    "...SSSSS....",
    ".....SS.....",
    ".....SS....."
  ],
  sakura: [
    "....PP....",
    "..PPPPPP..",
    ".PPPPPPPP.",
    "PPPPPPPPPP",
    ".PPPPPPPP.",
    "..PPPPPP..",
    "....PP....",
    "....SS....",
    "...SSS...."
  ],
  tulip: [
    "...TTTT...",
    "..TTTTTT..",
    ".TTTTTTTT.",
    ".TTTTTTTT.",
    ".TTTTTTTT.",
    "..TTTTTT..",
    "...TTTT...",
    "....SS....",
    "....SS...."
  ],
  daisy: [
    "....WW....",
    "..WWYYWW..",
    ".WYYYYYYW.",
    ".WYYYYYYW.",
    "..WWYYWW..",
    "....WW....",
    "....SS...."
  ]
}

const colorMap = {
  'R': '#ff4d6d', // Red
  'P': '#ffb3c1', // Pink
  'T': '#ff758f', // Tulip pink
  'W': '#ffffff', // White
  'Y': '#ffea00', // Yellow
  'S': '#72efdd', // Stem mint
  '.': 'transparent'
}

const pixelData = computed(() => {
  return layouts[props.type] || layouts.rose
})

const getColor = (c) => colorMap[c] || '#000'

const animationClass = computed(() => {
  const animations = ['sway', 'bob', 'pulse']
  return animations[Math.floor(Math.random() * animations.length)]
})
</script>

<style scoped>
.pixel-art {
  shape-rendering: crispedges;
  width: 100%;
  height: 100%;
}

@keyframes sway {
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
}
@keyframes bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.sway { animation: sway 3s ease-in-out infinite; }
.bob { animation: bob 2s ease-in-out infinite; }
.pulse { animation: pulse 4s ease-in-out infinite; }
</style>
