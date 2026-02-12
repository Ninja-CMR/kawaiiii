<template>
  <svg 
    viewBox="0 0 16 16" 
    xmlns="http://www.w3.org/2000/svg" 
    class="pixel-pet"
    :class="animationClass"
  >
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
  type: { type: String, default: 'cat' },
  color: { type: String, default: 'white' }
})

const layouts = {
  cat: [
    "....B....B....",
    "...BBB..BBB...",
    "..BBBBBBBBBB..",
    "..BBBBBBBBBB..",
    "..BBWBBBWB BB..",
    "..BBBBBBBBBB..",
    "...BBBBBBBB...",
    "....BBBBBB....",
    ".....BBBB.....",
    "....BBBBBB....",
    "...BBBBBBBB...",
    "....B....B...."
  ],
  dog: [
    ".....BBBB.....",
    "....BBBBBB....",
    "...BBBBBBBB...",
    "...BDDBBDDB...",
    "...BDDBBDDB...",
    "...BBBBBBBB...",
    "...BBWBBWBB...",
    "....BBBBBB....",
    ".....BBBB.....",
    "....BBBBBB....",
    "...BBBBBBBB...",
    "....BB..BB...."
  ],
  heart: [
    "....HH..HH....",
    "...HHHHHHHH...",
    "..HHHHHHHHHH..",
    "..HHHHHHHHHH..",
    "..HHHHHHHHHH..",
    "...HHHHHHHH...",
    "....HHHHHH....",
    ".....HHHH.....",
    "......HH......"
  ],
  bear: [
    "..BB......BB..",
    ".BBBB....BBBB.",
    "..BBBBBBBBBB..",
    ".BBBBBBBBBBBB.",
    ".BBWBBBBBBWBB.",
    ".BBBBBBBBBBBB.",
    "..BBBBBBBBBB..",
    "...BBBBBBBB...",
    "....BBBBBB....",
    "...BBBBBBBB...",
    "..BBBBBBBBBB..",
    "...BB....BB..."
  ]
}

const colorMap = {
  'B': (props.color === 'white' ? '#fff' : (props.color === 'ginger' ? '#ff914d' : '#8d6e63')),
  'W': '#000', // Eyes
  'H': '#ff4d6d', // Heart
  'D': '#3e2723', // Dog spots
  '.': 'transparent'
}

const pixelData = computed(() => {
  return layouts[props.type] || layouts.cat
})

const getColor = (c) => colorMap[c] || '#000'

const animationClass = computed(() => {
  const anims = ['float-slow', 'wiggle', 'jump']
  return anims[Math.floor(Math.random() * anims.length)]
})
</script>

<style scoped>
.pixel-pet {
  shape-rendering: crispedges;
  width: 100%;
  height: 100%;
}

@keyframes float-slow {
  0%, 100% { transform: translateY(0) rotate(-5deg); }
  50% { transform: translateY(-15px) rotate(5deg); }
}
@keyframes wiggle {
  0%, 100% { transform: rotate(-10deg); }
  50% { transform: rotate(10deg); }
}
@keyframes jump {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-30px) scaleY(0.8); }
}

.float-slow { animation: float-slow 4s ease-in-out infinite; }
.wiggle { animation: wiggle 2s ease-in-out infinite; }
.jump { animation: jump 1.5s ease-in-out infinite; }
</style>
