<script setup lang="ts">
import { ref, nextTick } from 'vue'

interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
  plan?: DayPlan[]
}

interface DayPlan {
  day: number
  date: string
  items: { time: string; activity: string; poi?: string; tip?: string }[]
}

const messages = ref<Message[]>([
  {
    id: 0,
    role: 'assistant',
    content: '你好！我是快鱼 AI 旅行助手。告诉我你想去哪里、玩几天、几个人，我来为你规划专属行程路线！',
  },
])

const city = ref('')
const days = ref<number | ''>('')
const persons = ref<number | ''>('')
const thinking = ref(false)
const scrollEl = ref<HTMLElement | null>(null)

function scrollBottom() {
  nextTick(() => {
    if (scrollEl.value) scrollEl.value.scrollTop = scrollEl.value.scrollHeight
  })
}

function generateMockPlan(c: string, d: number): DayPlan[] {
  const plans: DayPlan[] = []
  const base = new Date()
  base.setDate(base.getDate() + 7)
  for (let i = 0; i < Math.min(d, 3); i++) {
    const date = new Date(base)
    date.setDate(base.getDate() + i)
    const dateStr = `${date.getMonth() + 1}月${date.getDate()}日`
    plans.push({
      day: i + 1, date: dateStr,
      items: [
        { time: '09:00', activity: `抵达${c}，入住酒店`, poi: `${c}精品民宿`, tip: '建议提前网上预订，节省排队时间' },
        { time: '11:00', activity: `探索${c}最具特色的景区`, poi: i === 0 ? '历史文化街区' : i === 1 ? '自然风光区' : '休闲娱乐区', tip: '建议上午前往人流较少' },
        { time: '13:00', activity: '品尝当地特色午餐', poi: `${c}老字号餐厅`, tip: '人均约60-80元' },
        { time: '15:00', activity: '下午自由游览', poi: '打卡网红拍照点' },
        { time: '18:30', activity: '夜游城市', poi: `${c}夜市`, tip: '夜市美食不容错过！' },
      ],
    })
  }
  return plans
}

async function sendPlan() {
  const c = city.value.trim()
  const d = Number(days.value)
  const p = Number(persons.value)
  if (!c || !d || !p) return

  const userMsg: Message = {
    id: messages.value.length,
    role: 'user',
    content: `帮我规划 ${c} ${d} 天 ${p} 人的旅游路线`,
  }
  messages.value.push(userMsg)
  scrollBottom()
  thinking.value = true

  await new Promise(r => setTimeout(r, 1200))
  thinking.value = false

  const plan = generateMockPlan(c, d)
  messages.value.push({
    id: messages.value.length,
    role: 'assistant',
    content: `已为您生成 **${c} ${d} 日 ${p} 人**专属旅游路线！以下是详细行程安排：`,
    plan,
  })
  scrollBottom()
  city.value = ''
  days.value = ''
  persons.value = ''
}

const quickPrompts = ['成都3天美食游', '杭州2天西湖行', '重庆5天山城探险']

function quickFill(prompt: string) {
  const match = prompt.match(/^(.+?)(\d+)天/)
  if (match) {
    city.value = match[1]
    days.value = Number(match[2])
    persons.value = 2
  }
}
</script>

<template>
  <div class="flex flex-col h-full bg-neutral-50">

    <!-- Header -->
    <div class="bg-white px-4 pt-10 pb-4 border-b border-neutral-100">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-sm">
          <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/>
          </svg>
        </div>
        <div>
          <h1 class="text-base font-bold text-neutral-900">快鱼 AI 助手</h1>
          <p class="text-xs text-primary-500">智能规划您的旅行路线</p>
        </div>
      </div>
    </div>

    <!-- Messages -->
    <div ref="scrollEl" class="flex-1 overflow-y-auto px-4 py-4 pb-0 scrollbar-hide">
      <div class="flex flex-col gap-4">

        <div
          v-for="msg in messages"
          :key="msg.id"
          :class="msg.role === 'user' ? 'flex justify-end' : 'flex justify-start'"
        >
          <!-- Assistant Avatar -->
          <div v-if="msg.role === 'assistant'" class="flex items-end gap-2 max-w-full">
            <div class="w-8 h-8 flex-none rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">AI</div>
            <div class="flex flex-col gap-2 max-w-xs">
              <div class="bg-white rounded-3xl rounded-bl-md px-4 py-3 shadow-card text-sm text-neutral-800 leading-relaxed">
                {{ msg.content }}
              </div>

              <!-- Timeline Plan -->
              <div v-if="msg.plan && msg.plan.length" class="bg-white rounded-3xl shadow-card overflow-hidden">
                <div
                  v-for="dayPlan in msg.plan"
                  :key="dayPlan.day"
                  class="border-b border-neutral-100 last:border-b-0"
                >
                  <div class="px-4 py-2.5 bg-primary-50 flex items-center gap-2">
                    <span class="w-6 h-6 rounded-full bg-primary-500 text-white text-xs font-bold flex items-center justify-center">{{ dayPlan.day }}</span>
                    <span class="text-sm font-bold text-primary-700">第{{ dayPlan.day }}天 · {{ dayPlan.date }}</span>
                  </div>
                  <div class="px-4 py-3">
                    <div
                      v-for="(item, idx) in dayPlan.items"
                      :key="idx"
                      class="flex gap-3 mb-3 last:mb-0"
                    >
                      <div class="flex flex-col items-center">
                        <span class="text-xs text-primary-600 font-medium w-10 text-center">{{ item.time }}</span>
                        <div class="flex-1 w-px bg-neutral-200 mt-1" v-if="idx < dayPlan.items.length - 1"/>
                      </div>
                      <div class="flex-1 pb-1">
                        <p class="text-xs font-semibold text-neutral-900">{{ item.activity }}</p>
                        <p v-if="item.poi" class="text-xs text-primary-600 mt-0.5">📍 {{ item.poi }}</p>
                        <p v-if="item.tip" class="text-xs text-neutral-400 mt-0.5 italic">💡 {{ item.tip }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- User Bubble -->
          <div v-else class="max-w-xs">
            <div class="bg-primary-500 text-white rounded-3xl rounded-br-md px-4 py-3 text-sm leading-relaxed shadow-sm">
              {{ msg.content }}
            </div>
          </div>
        </div>

        <!-- Thinking indicator -->
        <div v-if="thinking" class="flex items-end gap-2">
          <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">AI</div>
          <div class="bg-white rounded-3xl rounded-bl-md px-4 py-3 shadow-card">
            <div class="flex gap-1 items-center">
              <span class="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style="animation-delay:0s"/>
              <span class="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style="animation-delay:0.15s"/>
              <span class="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style="animation-delay:0.3s"/>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Input Area -->
    <div class="flex-none bg-white px-4 pt-3 pb-24 border-t border-neutral-100">
      <!-- Quick Prompts -->
      <div class="flex gap-2 overflow-x-auto scrollbar-hide mb-3">
        <button
          v-for="prompt in quickPrompts"
          :key="prompt"
          @click="quickFill(prompt)"
          class="flex-none text-xs px-3 py-1.5 rounded-full bg-primary-50 text-primary-600 font-medium whitespace-nowrap hover:bg-primary-100 transition-colors"
        >
          {{ prompt }}
        </button>
      </div>

      <!-- Plan Input Card -->
      <div class="bg-neutral-50 rounded-2xl p-3 border border-neutral-200">
        <p class="text-xs text-neutral-500 mb-2 font-medium">快速生成路线</p>
        <div class="flex gap-2 mb-2">
          <input
            v-model="city"
            placeholder="目标城市"
            class="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white border border-neutral-200 text-sm outline-none focus:border-primary-400 transition-colors"
          />
          <input
            v-model="days"
            type="number"
            placeholder="天数"
            min="1" max="30"
            class="w-16 px-3 py-2 rounded-xl bg-white border border-neutral-200 text-sm outline-none focus:border-primary-400 transition-colors text-center"
          />
          <input
            v-model="persons"
            type="number"
            placeholder="人数"
            min="1" max="20"
            class="w-16 px-3 py-2 rounded-xl bg-white border border-neutral-200 text-sm outline-none focus:border-primary-400 transition-colors text-center"
          />
        </div>
        <button
          @click="sendPlan"
          :disabled="!city || !days || !persons"
          class="w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200 active:scale-95"
          :class="city && days && persons
            ? 'bg-primary-500 text-white shadow-sm'
            : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'"
        >
          AI 智能规划
        </button>
      </div>
    </div>
  </div>
</template>
