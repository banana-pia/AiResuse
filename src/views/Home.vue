<template>
  <div class="container">
    <el-card class="card">
      <h2 class="title">AI简历助手</h2>

      <el-input
        v-model="resume"
        type="textarea"
        :rows="10"
        placeholder="粘贴你的简历，或简单描述你的经历"
      />

      <el-button
        type="primary"
        class="btn"
        :loading="loading"
        @click="handleSubmit"
      >
        一键提升简历
      </el-button>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const resume = ref('')
const loading = ref(false)

// 👉 模拟AI
function mockAI(content) {
  let mode = ''

  if (!content) {
    mode = 'generate'
  } else if (content.length < 100) {
    mode = 'enhance_generate'
  } else {
    mode = 'optimize'
  }

  let result = ''

  if (mode === 'generate') {
    result = '【生成简历】\n姓名：张三\n技能：Vue3、JS\n项目：后台管理系统...'
  }

  if (mode === 'enhance_generate') {
    result = `【补全简历】\n${content}\n（已补全为完整简历）`
  }

  if (mode === 'optimize') {
    result = `【优化简历】\n${content}\n（已优化表达，更专业）`
  }

  return {
    mode,
    result,
    origin: content
  }
}

const handleSubmit = async () => {
  loading.value = true

  setTimeout(() => {
    const res = mockAI(resume.value)

    router.push({
      path: '/result',
      state: res
    })

    loading.value = false
  }, 1500) // 模拟AI耗时
}
</script>

<style scoped>
.container {
  padding: 20px;
  display: flex;
  justify-content: center;
}

.card {
  width: 100%;
  max-width: 600px;
}

.title {
  text-align: center;
  margin-bottom: 20px;
}

.btn {
  width: 100%;
  margin-top: 20px;
}

/* 移动端 */
@media (max-width: 768px) {
  .card {
    padding: 10px;
  }
}
</style>