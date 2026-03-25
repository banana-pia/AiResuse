<template>
  <div class="page">
    <!-- 输入阶段 -->
    <InputPanel v-if="store.step === 'input'" />

    <!-- AI处理中 -->
    <Processing v-if="store.step === 'processing'" />

    <!-- 编辑阶段（核心🔥） -->
    <!-- <EditorPanel v-if="store.step === 'editing'" /> -->
  </div>
</template>

<script setup>
import { useResumeStore } from '@/store/resume'

import InputPanel from '@/components/InputPanel.vue'
import Processing from '@/components/Processing.vue'
import EditorPanel from '@/components/EditorPanel.vue'

const store = useResumeStore()
</script>