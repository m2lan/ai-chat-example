<template>
  <footer id="contact" class="bg-slate-900 text-white py-16 md:py-20">
    <div class="section-container">
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        <!-- 品牌信息 -->
        <div class="lg:col-span-1">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center">
              <div class="i-carbon-chat text-white text-xl" />
            </div>
            <span class="text-xl font-bold">AI Chat</span>
          </div>
          <p class="text-gray-400 leading-relaxed">
            基于 AgentX 的可嵌入式 AI 对话组件，让智能对话触手可及。
          </p>
        </div>

        <!-- 产品 -->
        <div>
          <h4 class="text-sm font-semibold text-white uppercase tracking-wider mb-4">产品</h4>
          <ul class="space-y-3">
            <li><a href="#features" class="text-gray-400 hover:text-white transition-colors">功能特性</a></li>
            <li><a href="#demo" class="text-gray-400 hover:text-white transition-colors">在线演示</a></li>
            <li><a href="#" class="text-gray-400 hover:text-white transition-colors">定价方案</a></li>
            <li><a href="#" class="text-gray-400 hover:text-white transition-colors">更新日志</a></li>
          </ul>
        </div>

        <!-- 文档 -->
        <div>
          <h4 class="text-sm font-semibold text-white uppercase tracking-wider mb-4">文档</h4>
          <ul class="space-y-3">
            <li><a href="#" class="text-gray-400 hover:text-white transition-colors">快速开始</a></li>
            <li><a href="#" class="text-gray-400 hover:text-white transition-colors">API 参考</a></li>
            <li><a href="#" class="text-gray-400 hover:text-white transition-colors">示例代码</a></li>
            <li><a href="#" class="text-gray-400 hover:text-white transition-colors">常见问题</a></li>
          </ul>
        </div>

        <!-- 联系 -->
        <div>
          <h4 class="text-sm font-semibold text-white uppercase tracking-wider mb-4">联系我们</h4>
          <ul class="space-y-3">
            <li class="flex items-center gap-2 text-gray-400">
              <div class="i-carbon-email" />
              <span>support@example.com</span>
            </li>
            <li class="flex items-center gap-2 text-gray-400">
              <div class="i-carbon-logo-github" />
              <a href="#" class="hover:text-white transition-colors">GitHub</a>
            </li>
            <li class="flex items-center gap-2 text-gray-400">
              <div class="i-carbon-logo-discord" />
              <a href="#" class="hover:text-white transition-colors">Discord</a>
            </li>
          </ul>
        </div>
      </div>

      <!-- 底部版权 -->
      <div class="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-gray-500 text-sm">
          © 2026 AI Chat Widget. All rights reserved.
        </p>
        <div class="flex gap-6">
          <a href="#" class="text-gray-500 hover:text-white text-sm transition-colors">隐私政策</a>
          <a href="#" class="text-gray-500 hover:text-white text-sm transition-colors">服务条款</a>
        </div>
      </div>
    </div>
  </footer>
</template>
