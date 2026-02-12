<template>
  <div class="min-h-screen flex flex-col font-pixel overflow-x-hidden">
    <!-- Falling petals background (Global) -->
    <FallingPetals />

    <!-- Navigation -->
    <nav v-if="$route.path !== '/'" class="p-4 bg-white/40 border-b-4 border-white backdrop-blur-sm sticky top-0 z-50 flex justify-between items-center transition-all">
      <router-link to="/" class="font-pixel text-[10px] text-white drop-shadow-md hover:scale-110 transition-transform">KAWAII BOUQUET</router-link>
      <div class="flex gap-4">
        <router-link to="/builder" class="font-silkscreen text-[10px] text-[#5D4037] hover:text-[#FFB7C5] uppercase font-bold">CREER</router-link>
        <router-link to="/preview" class="font-silkscreen text-[10px] text-[#5D4037] hover:text-[#FFB7C5] uppercase font-bold">VOIR</router-link>
      </div>
    </nav>

    <main class="flex-grow relative z-10">
      <router-view v-slot="{ Component }">
        <transition name="page-zoom" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Global Music Player -->
    <MusicPlayer />
  </div>
</template>

<script setup>
import FallingPetals from './components/FallingPetals.vue'
import MusicPlayer from './components/MusicPlayer.vue'
</script>

<style>
.page-zoom-enter-active,
.page-zoom-leave-active {
  transition: all 0.4s cubic-bezier(0.5, 0, 0.5, 1);
}

.page-zoom-enter-from {
  opacity: 0;
  transform: scale(0.9) translateY(20px);
}
.page-zoom-leave-to {
  opacity: 0;
  transform: scale(1.1) translateY(-20px);
}

/* Custom Hide Scrollbar */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
