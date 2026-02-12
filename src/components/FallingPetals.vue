<template>
  <div class="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    <div 
      v-for="petal in petals" 
      :key="petal.id"
      class="absolute text-2xl animate-fall"
      :style="petal.style"
    >
      {{ petal.char }}
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const petals = ref([])
const chars = ['🌸', '✨', '💖', '🤍', '🍥']

onMounted(() => {
  setInterval(() => {
    const id = Date.now() + Math.random()
    const char = chars[Math.floor(Math.random() * chars.length)]
    const left = Math.random() * 100
    const duration = 5 + Math.random() * 10
    
    petals.value.push({
      id,
      char,
      style: {
        left: `${left}%`,
        top: '-50px',
        animationDuration: `${duration}s`,
        opacity: 0.6 + Math.random() * 0.4
      }
    })

    if (petals.value.length > 30) {
      petals.value.shift()
    }
  }, 1000)
})
</script>

<style scoped>
@keyframes fall {
  0% { transform: translateY(0) rotate(0deg); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
}

.animate-fall {
  animation: fall linear forwards;
}
</style>
