<script setup lang="ts">
import { ref } from 'vue'
import { mockUsers, mockBlogs } from '../mock/data'

const currentUser = mockUsers[0]
const userBlogs = mockBlogs.filter(b => b.userId === currentUser.id)

const orders = ref([
  { id: 1, type: '景点门票', name: '大熊猫基地 · 成人票', price: 90, status: '已使用', date: '2025-06-18' },
  { id: 2, type: '酒店预订', name: '岭南文化酒店 · 大床房', price: 380, status: '已完成', date: '2025-06-15' },
  { id: 3, type: '景点门票', name: '宽窄巷子 · 免费入场', price: 0, status: '已使用', date: '2025-06-10' },
])

const statusCls: Record<string, string> = {
  '已使用': 'bg-success-50 text-success-700',
  '已完成': 'bg-primary-50 text-primary-700',
  '待出行': 'bg-secondary-50 text-secondary-700',
}

const menuItems = [
  { icon: 'heart', label: '我的收藏', badge: '12' },
  { icon: 'map', label: '游览记录', badge: '5' },
  { icon: 'star', label: '我的评价' },
  { icon: 'bell', label: '消息通知', badge: '3' },
  { icon: 'settings', label: '偏好设置' },
  { icon: 'help', label: '帮助与反馈' },
]
</script>

<template>
  <div class="flex flex-col h-full bg-neutral-100 overflow-y-auto pb-24">

    <!-- Profile Header -->
    <div class="bg-gradient-to-br from-primary-600 to-primary-400 px-4 pt-12 pb-16 text-white">
      <div class="flex items-center gap-4">
        <div class="relative">
          <img
            :src="currentUser.avatar"
            :alt="currentUser.nickname"
            class="w-20 h-20 rounded-3xl object-cover border-3 border-white/30 shadow-xl"
          />
          <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-secondary-400 rounded-full border-2 border-white flex items-center justify-center">
            <svg class="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125"/>
            </svg>
          </div>
        </div>
        <div class="flex-1">
          <h2 class="text-xl font-bold">{{ currentUser.nickname }}</h2>
          <p class="text-white/80 text-sm mt-0.5">{{ currentUser.introduce }}</p>
          <div class="flex items-center gap-1 mt-1.5">
            <svg class="w-4 h-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/>
            </svg>
            <span class="text-white/70 text-sm">{{ currentUser.city }}</span>
          </div>
        </div>
      </div>

      <!-- Stats -->
      <div class="flex mt-6 gap-0">
        <div class="flex-1 text-center">
          <p class="text-2xl font-bold">{{ userBlogs.length }}</p>
          <p class="text-white/70 text-xs mt-0.5">游记</p>
        </div>
        <div class="w-px bg-white/20"/>
        <div class="flex-1 text-center">
          <p class="text-2xl font-bold">7</p>
          <p class="text-white/70 text-xs mt-0.5">足迹</p>
        </div>
        <div class="w-px bg-white/20"/>
        <div class="flex-1 text-center">
          <p class="text-2xl font-bold">3.2k</p>
          <p class="text-white/70 text-xs mt-0.5">获赞</p>
        </div>
        <div class="w-px bg-white/20"/>
        <div class="flex-1 text-center">
          <p class="text-2xl font-bold">128</p>
          <p class="text-white/70 text-xs mt-0.5">关注</p>
        </div>
      </div>
    </div>

    <!-- Content Card overlapping header -->
    <div class="-mt-8 mx-4 bg-white rounded-3xl shadow-card overflow-hidden mb-4">

      <!-- Orders Section -->
      <div class="px-4 pt-4 pb-2">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-sm font-bold text-neutral-900">旅游订单</h3>
          <span class="text-xs text-primary-500 font-medium">查看全部</span>
        </div>
        <div class="flex flex-col gap-2">
          <div
            v-for="order in orders"
            :key="order.id"
            class="flex items-center justify-between py-2.5 border-b border-neutral-100 last:border-b-0"
          >
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-2xl flex items-center justify-center"
                :class="order.type === '景点门票' ? 'bg-primary-50' : 'bg-secondary-50'"
              >
                <svg v-if="order.type === '景点门票'" class="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a3 3 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z"/>
                </svg>
                <svg v-else class="w-5 h-5 text-secondary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/>
                </svg>
              </div>
              <div>
                <p class="text-xs font-semibold text-neutral-900">{{ order.name }}</p>
                <p class="text-xs text-neutral-400 mt-0.5">{{ order.date }}</p>
              </div>
            </div>
            <div class="flex flex-col items-end gap-1">
              <span class="text-xs px-2 py-0.5 rounded-full font-medium" :class="statusCls[order.status]">{{ order.status }}</span>
              <span class="text-xs text-neutral-500">{{ order.price > 0 ? '¥' + order.price : '免费' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Menu Items -->
    <div class="mx-4 bg-white rounded-3xl shadow-card overflow-hidden mb-4">
      <div
        v-for="(item, idx) in menuItems"
        :key="item.label"
        class="flex items-center justify-between px-4 py-4 cursor-pointer hover:bg-neutral-50 transition-colors"
        :class="idx < menuItems.length - 1 ? 'border-b border-neutral-100' : ''"
      >
        <div class="flex items-center gap-3">
          <!-- Heart -->
          <div class="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center">
            <svg v-if="item.icon === 'heart'" class="w-5 h-5 text-error-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/>
            </svg>
            <svg v-else-if="item.icon === 'map'" class="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z"/>
            </svg>
            <svg v-else-if="item.icon === 'star'" class="w-5 h-5 text-secondary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"/>
            </svg>
            <svg v-else-if="item.icon === 'bell'" class="w-5 h-5 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"/>
            </svg>
            <svg v-else-if="item.icon === 'settings'" class="w-5 h-5 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"/>
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            <svg v-else class="w-5 h-5 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"/>
            </svg>
          </div>
          <span class="text-sm text-neutral-800 font-medium">{{ item.label }}</span>
        </div>
        <div class="flex items-center gap-2">
          <span v-if="item.badge" class="w-5 h-5 rounded-full bg-error-500 text-white text-xs font-bold flex items-center justify-center">{{ item.badge }}</span>
          <svg class="w-4 h-4 text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>
