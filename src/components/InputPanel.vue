<template>
  <div class="page-container">

    <!-- 🔥 Hero区 -->
    <div class="hero">
      <h1>AI 简历优化助手</h1>
      <p>支持简历优化 / 岗位生成 / 截图识别，一键生成专业简历</p>
    </div>

    <!-- 💎 主卡片 -->
    <el-card class="main-card">

      <!-- 输入方式 -->
      <el-tabs v-model="activeTab" stretch>

        <!-- ✍️ 文本 -->
        <el-tab-pane label="粘贴内容" name="text">
          <el-input v-model="textInput" type="textarea" :rows="12" placeholder="粘贴你的简历，或者岗位JD..." />
        </el-tab-pane>

        <!-- 📄 岗位 -->
        <el-tab-pane label="岗位JD" name="jd">
          <el-input v-model="jdInput" type="textarea" :rows="8" placeholder="粘贴招聘岗位描述，AI为你生成匹配简历" />
        </el-tab-pane>

        <!-- 🖼️ 上传 -->
        <el-tab-pane label="上传截图" name="image">
          <el-upload drag action="#" :auto-upload="false" :on-change="handleImage" class="upload">
            <div class="upload-box">
              <div class="icon">📄</div>
              <div>拖拽截图到这里，或点击上传</div>
            </div>
          </el-upload>
        </el-tab-pane>

      </el-tabs>

      <!-- 🚀 按钮 -->
      <el-button type="primary" class="submit-btn" :loading="loading" @click="handleSubmit">
        🚀 一键生成简历 
      </el-button>

    </el-card>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const activeTab = ref('text')
const textInput = ref('')
const jdInput = ref('')
const imageFile = ref(null)
const loading = ref(false)

// 👉 模拟AI（后续直接替换接口）
function mockAI({ type, content }) {
  if (type === 'text') {
    return content
      ? `【优化简历】\n${content}\n（已优化表达）`
      : '【生成简历】\n姓名：张三\n技能：Vue3、JS\n项目：...'
  }

  if (type === 'jd') {
    return `【岗位定制简历】\n基于岗位：${content}\n生成匹配简历...`
  }

  if (type === 'image') {
    return '【截图识别简历】\n已识别图片内容并生成简历...'
  }
}

const handleImage = (file) => {
  imageFile.value = file.raw
}

const handleSubmit = () => {
  loading.value = true

  setTimeout(() => {
    let type = activeTab.value
    let content =
      type === 'text'
        ? textInput.value
        : type === 'jd'
        ? jdInput.value
        : imageFile.value

    const result = mockAI({ type, content })

    router.push({
      path: '/result',
      state: {
        result,
        type,
        origin: content
      }
    })

    loading.value = false
  }, 1200)
}
</script>

<style scoped>

/* 🌍 页面容器（全局适配核心） */
.page-container {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 16px;
  box-sizing: border-box;
}

/* 🔥 Hero */
.hero {
  text-align: center;
  margin-bottom: 24px;
}

.hero h1 {
  font-size: clamp(22px, 5vw, 34px);
  font-weight: bold;
}

.hero p {
  margin-top: 10px;
  color: #666;
  font-size: clamp(13px, 2.5vw, 16px);
}

/* 💎 卡片 */
.main-card {
  border-radius: 16px;
  padding: clamp(14px, 3vw, 24px);
}

/* 上传 */
.upload-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px 0;
}

.icon {
  font-size: 30px;
}

/* 🚀 按钮 */
.submit-btn {
  width: 100%;
  margin-top: 20px;
  height: 44px;
  font-size: clamp(14px, 2.5vw, 16px);
}

/* 📱 移动端优化 */
@media (max-width: 768px) {

  .page-container {
    padding: 12px;
  }

  .main-card {
    padding: 12px;
  }

}
</style>