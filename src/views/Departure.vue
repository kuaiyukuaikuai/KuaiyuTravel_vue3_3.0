<script setup lang="ts">
import { ref } from 'vue'
import { mockTravelGroups, mockUsers } from '../mock/data'

const showCreateModal = ref(false)
const showJoinModal = ref(false)

const statusLabel: Record<number, { text: string; cls: string }> = {
  1: { text: '组队中', cls: 'bg-primary-100 text-primary-700' },
  2: { text: '已满员', cls: 'bg-neutral-200 text-neutral-500' },
  3: { text: '已结束', cls: 'bg-neutral-100 text-neutral-400' },
}

function progressWidth(current: number, max: number) {
  return Math.round((current / max) * 100) + '%'
}

function progressColor(current: number, max: number) {
  const ratio = current / max
  if (ratio >= 1) return 'bg-neutral-400'
  if (ratio >= 0.7) return 'bg-secondary-400'
  return 'bg-primary-500'
}

function formatDepartTime(t: string) {
  const d = new Date(t)
  return `${d.getMonth() + 1}月${d.getDate()}日 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} 出发`
}

function getCreator(id: number) {
  return mockUsers.find(u => u.id === id) ?? mockUsers[0]
}

const newGroup = ref({ title: '', destination: '', maxMembers: 4, departTime: '' })
const joinCode = ref('')
</script>

<template>
  <div class="flex flex-col h-full bg-neutral-100">

    <!-- Header -->
    <div class="bg-white px-4 pt-10 pb-4">
      <h1 class="text-xl font-bold text-neutral-900 mb-4">行程</h1>

      <!-- Two Main Action Buttons -->
      <div class="flex gap-3 mb-3">
        <button
          @click="showCreateModal = true"
          class="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-primary-500 text-white font-bold text-base shadow-sm active:scale-95 transition-transform"
        >
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/>
          </svg>
          发起组团
        </button>
        <button
          @click="showJoinModal = true"
          class="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-white border-2 border-primary-500 text-primary-600 font-bold text-base active:scale-95 transition-transform"
        >
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"/>
          </svg>
          加入拼团
        </button>
      </div>

      <!-- My Plans Entry -->
      <button class="w-full flex items-center justify-between py-3 px-4 rounded-2xl bg-neutral-50 border border-neutral-200 text-neutral-700 text-sm font-medium hover:bg-neutral-100 transition-colors active:scale-95">
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z"/>
          </svg>
          <span>我的旅游计划</span>
        </div>
        <svg class="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/>
        </svg>
      </button>
    </div>

    <!-- ===== Group Feed ===== -->
    <div class="flex-1 overflow-y-auto px-4 pt-4 pb-24">
      <div class="flex items-center justify-between mb-3">
        <h2 class="text-base font-bold text-neutral-900">组团大厅</h2>
        <span class="text-xs text-neutral-500">{{ mockTravelGroups.filter(g => g.status === 1).length }} 个组队中</span>
      </div>

      <div class="flex flex-col gap-3">
        <div
          v-for="group in mockTravelGroups"
          :key="group.id"
          class="bg-white rounded-3xl p-4 shadow-card hover:shadow-card-hover transition-shadow cursor-pointer"
          :class="group.status !== 1 ? 'opacity-70' : ''"
        >
          <!-- Top Row -->
          <div class="flex items-start justify-between mb-3">
            <div class="flex-1 pr-3">
              <h3 class="text-sm font-bold text-neutral-900 leading-snug">{{ group.title }}</h3>
              <div class="flex items-center gap-2 mt-1">
                <span class="flex items-center gap-1 text-xs text-neutral-500">
                  <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/>
                  </svg>
                  {{ group.destination }}
                </span>
                <span class="text-neutral-300">·</span>
                <span class="text-xs text-neutral-500">{{ formatDepartTime(group.departTime) }}</span>
              </div>
            </div>
            <span
              class="flex-none text-xs px-2.5 py-1 rounded-full font-medium"
              :class="statusLabel[group.status]?.cls"
            >
              {{ statusLabel[group.status]?.text }}
            </span>
          </div>

          <!-- Progress Bar -->
          <div class="mb-3">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-xs text-neutral-500">队伍进度</span>
              <span class="text-xs font-bold text-neutral-800">
                <span :class="group.status === 2 ? 'text-neutral-500' : 'text-primary-600'">{{ group.currentMembers }}</span>
                <span class="text-neutral-400"> / {{ group.maxMembers }} 人</span>
              </span>
            </div>
            <div class="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-500"
                :class="progressColor(group.currentMembers, group.maxMembers)"
                :style="{ width: progressWidth(group.currentMembers, group.maxMembers) }"
              />
            </div>
          </div>

          <!-- Creator + Action -->
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <img
                :src="getCreator(group.creatorId).avatar"
                class="w-7 h-7 rounded-full object-cover border-2 border-white shadow-sm"
              />
              <span class="text-xs text-neutral-600">{{ getCreator(group.creatorId).nickname }} 发起</span>
            </div>
            <button
              v-if="group.status === 1"
              class="text-xs px-4 py-1.5 rounded-full bg-primary-500 text-white font-medium active:scale-95 transition-transform"
            >
              申请加入
            </button>
            <span v-else class="text-xs text-neutral-400">已关闭</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Create Group Modal -->
    <transition name="slide-up">
      <div v-if="showCreateModal" class="fixed inset-0 z-50 flex items-end">
        <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="showCreateModal = false"/>
        <div class="relative w-full bg-white rounded-t-3xl px-5 pt-5 pb-10 z-10">
          <div class="flex items-center justify-between mb-5">
            <h3 class="text-lg font-bold text-neutral-900">发起组团</h3>
            <button @click="showCreateModal = false" class="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center">
              <svg class="w-4 h-4 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <div class="flex flex-col gap-3">
            <input v-model="newGroup.title" placeholder="组团标题（如：成都3日美食之旅）" class="w-full px-4 py-3 rounded-2xl bg-neutral-100 text-sm outline-none focus:ring-2 focus:ring-primary-300"/>
            <input v-model="newGroup.destination" placeholder="目的地城市" class="w-full px-4 py-3 rounded-2xl bg-neutral-100 text-sm outline-none focus:ring-2 focus:ring-primary-300"/>
            <div class="flex gap-3">
              <div class="flex-1">
                <label class="text-xs text-neutral-500 mb-1 block">最大人数</label>
                <select v-model="newGroup.maxMembers" class="w-full px-4 py-3 rounded-2xl bg-neutral-100 text-sm outline-none focus:ring-2 focus:ring-primary-300">
                  <option v-for="n in [2,4,6,8,10,12]" :key="n" :value="n">{{ n }} 人</option>
                </select>
              </div>
              <div class="flex-1">
                <label class="text-xs text-neutral-500 mb-1 block">出发时间</label>
                <input v-model="newGroup.departTime" type="date" class="w-full px-4 py-3 rounded-2xl bg-neutral-100 text-sm outline-none focus:ring-2 focus:ring-primary-300"/>
              </div>
            </div>
            <button @click="showCreateModal = false" class="w-full py-4 rounded-2xl bg-primary-500 text-white font-bold text-base mt-2 active:scale-95 transition-transform">
              发布组团
            </button>
          </div>
        </div>
      </div>
    </transition>

    <!-- Join Group Modal -->
    <transition name="slide-up">
      <div v-if="showJoinModal" class="fixed inset-0 z-50 flex items-end">
        <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="showJoinModal = false"/>
        <div class="relative w-full bg-white rounded-t-3xl px-5 pt-5 pb-10 z-10">
          <div class="flex items-center justify-between mb-5">
            <h3 class="text-lg font-bold text-neutral-900">加入拼团</h3>
            <button @click="showJoinModal = false" class="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center">
              <svg class="w-4 h-4 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <p class="text-sm text-neutral-500 mb-4">输入拼团码或从组团大厅直接申请加入</p>
          <input v-model="joinCode" placeholder="输入拼团邀请码" class="w-full px-4 py-3 rounded-2xl bg-neutral-100 text-sm outline-none focus:ring-2 focus:ring-primary-300 mb-3"/>
          <button @click="showJoinModal = false" class="w-full py-4 rounded-2xl bg-primary-500 text-white font-bold text-base active:scale-95 transition-transform">
            确认加入
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.slide-up-enter-active, .slide-up-leave-active { transition: transform 0.3s ease, opacity 0.3s; }
.slide-up-enter-from, .slide-up-leave-to { transform: translateY(100%); opacity: 0; }
</style>
