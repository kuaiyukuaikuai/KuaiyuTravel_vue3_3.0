<script setup lang="ts">
import BottomNav from './components/BottomNav.vue'
</script>

<template>
  <div class="relative w-full max-w-md mx-auto bg-white overflow-hidden" style="height: 100dvh;">
    <main class="h-full overflow-hidden">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" class="h-full" />
        </transition>
      </router-view>
    </main>
    <BottomNav />
  </div>
</template>

<style>
html, body {
  height: 100%;
  background: #e5e7eb;
}
#app {
  height: 100%;
  display: flex;
  justify-content: center;
}
.fade-enter-active, .fade-leave-active { transition: opacity 0.15s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
