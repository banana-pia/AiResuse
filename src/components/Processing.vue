<!-- AI处理中组件（体验关键） -->
<template>
  <div class="processing">
    <el-card>
      <p>{{ text }}</p>
      <el-progress :percentage="percentage" />
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useResumeStore } from '@/store/resume'

const store = useResumeStore()

const text = ref('正在分析你的简历...')
const percentage = ref(10)

onMounted(() => {
  const steps = [
    '正在分析你的简历...',
    '正在理解内容结构...',
    '正在生成优化结果...'
  ]

  let i = 0

  const timer = setInterval(() => {
    if (i < steps.length) {
      text.value = steps[i]
      percentage.value += 30
      i++
    } else {
      clearInterval(timer)

      // ✅ 核心：告诉系统“结束了”
      finishProcessing()
    }
  }, 500)
})

const finishProcessing = () => {
  // 👉 这里模拟AI结果（后面你换成真实接口）
  store.setResult({
    mode: store.mode,
    origin: store.originContent,
    result: store.originContent + '\n（AI处理完成）'
  })

  // 🔥 切换到编辑页
  store.setStep('editing')
}
</script>
