<script setup lang="ts">
import { ref, onMounted, shallowRef } from 'vue'

// 模拟对话数据
const messages = ref([
  {
    role: 'assistant' as const,
    content: '你好！我是 AI 助手，有什么可以帮你的吗？',
  },
  {
    role: 'user' as const,
    content: '帮我查看一下今天的销售数据',
  },
  {
    role: 'assistant' as const,
    content: '好的，正在为您查询今日销售数据...',
    toolCall: {
      name: 'querySalesData',
      status: 'success',
      result: '今日销售额: ¥128,560',
    },
  },
  {
    role: 'assistant' as const,
    content: '今日销售数据如下：\n\n📊 **今日销售额**: ¥128,560\n📈 **环比增长**: +12.5%\n👥 **订单数**: 326 单\n\n需要我生成详细的分析报告吗？',
  },
])

const displayedMessages = ref<typeof messages.value>([])
const isTyping = ref(false)
const currentText = ref('')
const typingIndex = ref(0)

// 打字机效果
function typeMessage(text: string, index: number) {
  return new Promise<void>((resolve) => {
    isTyping.value = true
    currentText.value = ''
    typingIndex.value = 0

    const interval = setInterval(() => {
      if (typingIndex.value < text.length) {
        currentText.value += text[typingIndex.value]
        typingIndex.value++
      } else {
        clearInterval(interval)
        displayedMessages.value.push(messages.value[index])
        isTyping.value = false
        resolve()
      }
    }, 30)
  })
}

// 依次显示消息
async function playDemo() {
  displayedMessages.value = []
  for (let i = 0; i < messages.value.length; i++) {
    const msg = messages.value[i]
    if (msg.role === 'assistant' && i > 0) {
      await typeMessage(msg.content, i)
      await new Promise((r) => setTimeout(r, 500))
    } else {
      displayedMessages.value.push(msg)
      await new Promise((r) => setTimeout(r, 800))
    }
  }
}

onMounted(() => {
  // 使用 IntersectionObserver 触发演示
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        playDemo()
        observer.disconnect()
      }
    },
    { threshold: 0.3 }
  )

  const el = document.getElementById('demo')
  if (el) observer.observe(el)
})
</script>

<template>
  <section id="demo" class="py-24 md:py-32 bg-gradient-to-b from-gray-50 to-white">
    <div class="section-container">
      <!-- 标题 -->
      <div class="text-center max-w-3xl mx-auto mb-16 fade-in-up">
        <span class="inline-block px-4 py-1.5 bg-brand-50 text-brand-600 rounded-full text-sm font-medium mb-4">
          在线演示
        </span>
        <h2 class="heading-2 text-gray-900 mb-4">
          看看实际效果
        </h2>
        <p class="text-lg text-gray-600">
          支持流式响应、工具调用、实体链接，还原真实业务场景
        </p>
      </div>

      <!-- 演示区域 -->
      <div class="max-w-2xl mx-auto fade-in-up">
        <div class="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <!-- 头部 -->
          <div class="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-brand-600 to-brand-500">
            <div class="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <div class="i-carbon-chat text-white text-xl" />
            </div>
            <div>
              <h3 class="text-white font-semibold">AI 助手</h3>
              <div class="flex items-center gap-1.5">
                <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span class="text-sm text-white/80">在线</span>
              </div>
            </div>
          </div>

          <!-- 消息列表 -->
          <div class="h-96 overflow-y-auto p-6 space-y-4">
            <div
              v-for="(msg, index) in displayedMessages"
              :key="index"
              class="flex gap-3"
              :class="msg.role === 'user' ? 'flex-row-reverse' : ''"
            >
              <!-- 头像 -->
              <div
                class="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center"
                :class="msg.role === 'user' ? 'bg-brand-100' : 'bg-brand-600'"
              >
                <div
                  :class="msg.role === 'user' ? 'i-carbon-user text-brand-600' : 'i-carbon-chat text-white'"
                  class="text-sm"
                />
              </div>

              <!-- 消息气泡 -->
              <div
                class="max-w-[80%] rounded-2xl px-4 py-3"
                :class="msg.role === 'user'
                  ? 'bg-brand-600 text-white rounded-tr-md'
                  : 'bg-gray-100 text-gray-800 rounded-tl-md'"
              >
                <!-- 工具调用 -->
                <div
                  v-if="msg.toolCall"
                  class="mb-3 p-3 bg-white/10 rounded-xl text-sm"
                >
                  <div class="flex items-center gap-2 mb-1">
                    <div class="i-carbon-tools text-xs" />
                    <span class="font-medium">{{ msg.toolCall.name }}</span>
                    <span
                      class="px-2 py-0.5 rounded-full text-xs"
                      :class="msg.toolCall.status === 'success' ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'"
                    >
                      {{ msg.toolCall.status === 'success' ? '成功' : '执行中' }}
                    </span>
                  </div>
                  <div class="text-white/70">{{ msg.toolCall.result }}</div>
                </div>

                <!-- 消息内容 -->
                <div class="whitespace-pre-wrap text-sm leading-relaxed">{{ msg.content }}</div>
              </div>
            </div>

            <!-- 正在输入 -->
            <div v-if="isTyping" class="flex gap-3">
              <div class="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
                <div class="i-carbon-chat text-white text-sm" />
              </div>
              <div class="bg-gray-100 rounded-2xl rounded-tl-md px-4 py-3">
                <div class="whitespace-pre-wrap text-sm leading-relaxed text-gray-800">
                  {{ currentText }}<span class="inline-block w-0.5 h-4 bg-brand-600 animate-pulse ml-0.5" />
                </div>
              </div>
            </div>
          </div>

          <!-- 底部输入框 -->
          <div class="border-t border-gray-100 px-6 py-4">
            <div class="flex items-center gap-3">
              <button class="p-2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
                <div class="i-carbon-attachment text-xl" />
              </button>
              <div class="flex-1 bg-gray-50 rounded-xl px-4 py-2.5 text-gray-400 text-sm">
                输入消息...
              </div>
              <button class="p-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors cursor-pointer">
                <div class="i-carbon-send text-xl" />
              </button>
            </div>
          </div>
        </div>

        <!-- 提示文字 -->
        <p class="text-center text-gray-500 text-sm mt-6">
          💡 这是一个演示动画，实际组件支持实时流式对话
        </p>
      </div>
    </div>
  </section>
</template>
