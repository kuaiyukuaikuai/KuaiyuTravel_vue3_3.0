<script setup lang="ts">
import { ref, computed } from 'vue'
import { mockPois, mockBlogs, mockUsers } from '../mock/data'
import type { Poi } from '../types'

const POI_TYPES = [
  { id: 1, label: '美食', emoji: '🍜', color: 'bg-accent-50 text-accent-600' },
  { id: 2, label: '景点', emoji: '🏔️', color: 'bg-primary-50 text-primary-600' },
  { id: 3, label: '酒店', emoji: '🏨', color: 'bg-secondary-50 text-secondary-700' },
  { id: 4, label: '休闲', emoji: '☕', color: 'bg-success-50 text-success-700' },
]

const activeTypeId = ref<number | null>(null)
const showCheckin = ref(false)
const checkinDone = ref(false)

const filteredPois = computed<Poi[]>(() => {
  if (!activeTypeId.value) return mockPois
  return mockPois.filter(p => p.typeId === activeTypeId.value)
})

function selectType(id: number) {
  activeTypeId.value = activeTypeId.value === id ? null : id
}

function handleCheckin() {
  checkinDone.value = true
  showCheckin.value = true
  setTimeout(() => { showCheckin.value = false }, 2000)
}

function getUserById(id: number) {
  return mockUsers.find(u => u.id === id) ?? mockUsers[0]
}

function formatLiked(n: number) {
  return n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n)
}

function firstImage(images: string) {
  return images.split(',')[0]
}

function blogImages(images: string) {
  return images.split(',').slice(0, 4)
}

function poiTypeLabel(typeId: number) {
  return POI_TYPES.find(t => t.id === typeId)?.label ?? ''
}

function formatScore(score: number) {
  return (score / 10).toFixed(1)
}

function formatTime(t: string) {
  return t.slice(0, 10)
}
</script>

<template>
  <div class="flex flex-col h-full bg-neutral-100">

    <!-- ===== TOP 30% AREA ===== -->
    <div class="flex-none" style="height: 30vh; min-height: 200px;">
      <!-- Header -->
      <div class="bg-white px-4 pt-10 pb-3">
        <div class="flex items-center justify-between mb-4">
          <h1 class="text-xl font-bold text-neutral-900">发现</h1>
          <button class="w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center">
            <svg class="w-5 h-5 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"/>
            </svg>
          </button>
        </div>

        <!-- Category Tabs + Check-in -->
        <div class="flex items-center gap-2">
          <div class="flex gap-2 flex-1 overflow-x-auto scrollbar-hide">
            <button
              v-for="type in POI_TYPES"
              :key="type.id"
              @click="selectType(type.id)"
              class="flex-none flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
              :class="activeTypeId === type.id
                ? 'bg-primary-500 text-white shadow-sm'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'"
            >
              <span class="text-base leading-none">{{ type.emoji }}</span>
              <span>{{ type.label }}</span>
            </button>
          </div>

          <!-- Check-in Button -->
          <button
            @click="handleCheckin"
            class="flex-none flex items-center gap-1 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200"
            :class="checkinDone
              ? 'bg-success-500 text-white'
              : 'bg-secondary-400 text-neutral-900 hover:bg-secondary-500'"
          >
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/>
            </svg>
            <span>{{ checkinDone ? '已打卡' : '签到' }}</span>
          </button>
        </div>
      </div>

      <!-- POI Horizontal Scroll List -->
      <div class="bg-white mt-0.5 px-4 py-3 overflow-x-auto scrollbar-hide" style="height: calc(30vh - 130px); min-height: 80px;">
        <div class="flex gap-3" style="width: max-content">
          <div
            v-for="poi in filteredPois"
            :key="poi.id"
            class="flex-none w-32 cursor-pointer group"
          >
            <div class="relative w-32 h-20 rounded-2xl overflow-hidden">
              <img
                :src="firstImage(poi.images)"
                :alt="poi.name"
                class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"/>
              <div class="absolute bottom-1.5 left-2 right-2">
                <p class="text-white text-xs font-semibold truncate">{{ poi.name }}</p>
                <div class="flex items-center gap-1">
                  <span class="text-secondary-300 text-xs">★ {{ formatScore(poi.score) }}</span>
                  <span class="text-white/70 text-xs">·</span>
                  <span class="text-white/70 text-xs">¥{{ poi.price }}/人</span>
                </div>
              </div>
              <div class="absolute top-1.5 left-1.5">
                <span class="text-xs px-1.5 py-0.5 rounded-full bg-white/80 text-neutral-700 font-medium">
                  {{ poiTypeLabel(poi.typeId) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ===== BOTTOM 70% AREA — Blog Feed ===== -->
    <div class="flex-1 overflow-y-auto bg-neutral-100" style="height: 70vh;">
      <div class="px-4 pt-3 pb-24">
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-base font-bold text-neutral-900">旅行社区</h2>
          <span class="text-xs text-neutral-500">最新游记</span>
        </div>

        <!-- Blog Cards -->
        <div class="flex flex-col gap-4">
          <article
            v-for="blog in mockBlogs"
            :key="blog.id"
            class="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-200 cursor-pointer"
          >
            <!-- Cover Image -->
            <div class="relative w-full h-48 overflow-hidden">
              <img
                :src="firstImage(blog.images)"
                :alt="blog.title"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"/>
            </div>

            <!-- Content -->
            <div class="px-4 pt-3 pb-4">
              <h3 class="text-sm font-bold text-neutral-900 leading-snug mb-1">{{ blog.title }}</h3>
              <p class="text-xs text-neutral-500 line-clamp-2 leading-relaxed mb-3">{{ blog.content }}</p>

              <!-- Image Grid (if multiple) -->
              <div v-if="blogImages(blog.images).length > 1" class="flex gap-1 mb-3">
                <div
                  v-for="(img, idx) in blogImages(blog.images).slice(1, 4)"
                  :key="idx"
                  class="flex-1 aspect-square rounded-xl overflow-hidden"
                >
                  <img :src="img" class="w-full h-full object-cover"/>
                </div>
              </div>

              <!-- Footer -->
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <img
                    :src="getUserById(blog.userId).avatar"
                    class="w-7 h-7 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <span class="text-xs text-neutral-600 font-medium">{{ getUserById(blog.userId).nickname }}</span>
                  <span class="text-xs text-neutral-400">{{ formatTime(blog.createTime) }}</span>
                </div>
                <div class="flex items-center gap-3">
                  <div class="flex items-center gap-1 text-neutral-500">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/>
                    </svg>
                    <span class="text-xs">{{ formatLiked(blog.liked) }}</span>
                  </div>
                  <div class="flex items-center gap-1 text-neutral-500">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"/>
                    </svg>
                    <span class="text-xs">{{ blog.comments }}</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>

    <!-- Check-in Toast -->
    <transition name="fade">
      <div
        v-if="showCheckin"
        class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-neutral-900/80 text-white text-sm font-medium px-6 py-3 rounded-2xl shadow-xl backdrop-blur-sm"
      >
        签到成功！今日打卡 +10 积分
      </div>
    </transition>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
