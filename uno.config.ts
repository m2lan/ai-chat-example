import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetUno,
  presetWebFonts,
} from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
      warn: true,
    }),
  ],
  shortcuts: {
    // 按钮
    'btn-primary': 'px-6 py-2.5 bg-brand-600 text-white rounded-lg font-medium transition-all duration-300 hover:bg-brand-700 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer',
    'btn-outline': 'px-6 py-2.5 border-2 border-brand-600 text-brand-600 rounded-lg font-medium transition-all duration-300 hover:bg-brand-600 hover:text-white hover:-translate-y-0.5 cursor-pointer',
    'btn-ghost': 'px-6 py-2.5 text-brand-600 rounded-lg font-medium transition-all duration-300 hover:bg-brand-50 cursor-pointer',

    // 卡片
    'card': 'bg-white rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5',

    // 容器
    'section-container': 'max-w-1536px mx-auto px-6 md:px-8 2xl:px-12',

    // 标题
    'heading-1': 'text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight',
    'heading-2': 'text-3xl md:text-4xl font-bold tracking-tight',
    'heading-3': 'text-xl md:text-2xl font-semibold',

    // 渐入动画
    'fade-in-up': 'opacity-0 translate-y-6 transition-all duration-600 ease-out',
    'fade-in-up-visible': 'opacity-100 translate-y-0',
  },
  theme: {
    colors: {
      brand: {
        50: '#eff6ff',
        100: '#dbeafe',
        200: '#bfdbfe',
        300: '#93c5fd',
        400: '#60a5fa',
        500: '#3b82f6',
        600: '#2563eb',
        700: '#1d4ed8',
        800: '#1e40af',
        900: '#1e3a8a',
        950: '#172554',
      },
    },
  },
})
