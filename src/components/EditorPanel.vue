<template>
  <div class="page-container">

    <!-- 🔥 顶部工具栏 -->
    <div class="toolbar">
      <div class="group">
        <el-button @click="previewMode = false">编辑</el-button>
        <el-button type="primary" @click="previewMode = true">预览</el-button>
      </div>

      <div class="group">
        <el-select v-model="store.template" class="select">
          <el-option label="简洁版" value="simple" />
          <el-option label="现代版" value="modern" />
          <el-option label="专业版" value="pro" />
        </el-select>

        <el-button @click="handleOptimize">再优化</el-button>
        <el-button @click="handleRegenerate">换一版</el-button>
        <el-button type="success" @click="exportPDF">导出PDF</el-button>
      </div>
    </div>

    <!-- 🟡 编辑区 -->
    <div v-if="!previewMode" class="editor-grid">
      <!-- 原始 -->
      <div class="card">
        <h3>原始内容</h3>
        <el-input v-model="store.originContent" type="textarea" :rows="20" />
      </div>

      <!-- AI结果 -->
      <div class="card highlight">
        <h3>AI优化结果</h3>
        <el-input v-model="store.resultContent" type="textarea" :rows="20" />
      </div>
    </div>

    <!-- 🔥 预览区 -->
    <div v-else class="preview-wrapper">
      <div class="paper">
        <ResumeRender
          :data="store.resultContent"
          :template="store.template"
        />
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { useResumeStore } from '@/store/resume'
import ResumeRender from './ResumeRender.vue'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

const store = useResumeStore()
const previewMode = ref(true)

const handleOptimize = () => {
  store.resultContent += '\n（AI再次优化）'
}

const handleRegenerate = () => {
  store.resultContent = store.originContent + '\n（新版本）'
}

const exportPDF = async () => {
  previewMode.value = true
  await nextTick()

  const el = document.querySelector('.paper')

  const canvas = await html2canvas(el, {
    scale: 2,
    useCORS: true
  })

  const img = canvas.toDataURL('image/png')

  const pdf = new jsPDF('p', 'mm', 'a4')

  const width = 210
  const height = (canvas.height * width) / canvas.width

  pdf.addImage(img, 'PNG', 0, 0, width, height)
  pdf.save('AI简历.pdf')
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: linear-gradient(135deg, #eef2ff, #f8fafc);
  padding: 16px;
}

/* 🔥 工具栏 */
.toolbar {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  background: #fff;
  padding: 12px;
  border-radius: 12px;
  margin-bottom: 16px;
}

.group {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.select {
  width: 140px;
}

/* 🟡 核心：响应式 Grid */
.editor-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

/* 卡片 */
.card {
  background: #fff;
  padding: 16px;
  border-radius: 12px;
}

.highlight {
  border: 2px solid #409eff;
}

/* 🔥 预览 */
.preview-wrapper {
  display: flex;
  justify-content: center;
}

/* 白纸 */
.paper {
  width: 800px;
  background: #fff;
  /* padding: 40px; */
  border-radius: 10px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.1);
}

/* 📱 移动端适配 */
@media (max-width: 768px) {

  /* 工具栏变紧凑 */
  .toolbar {
    flex-direction: column;
  }

  .group {
    width: 100%;
  }

  .group .el-button {
    flex: 1;
  }

  .select {
    width: 100%;
  }

  /* 🔥 核心：变成上下布局 */
  .editor-grid {
    grid-template-columns: 1fr;
  }

  /* 预览缩放 */
  .paper {
    /* transform: scale(0.55);
    transform-origin: top center; */
  }
}
</style>