<template>
  <div class="resume">

    <!-- 姓名 -->
    <EditableBlock title="姓名" v-model="data.name" />

    <!-- 技能 -->
    <EditableBlock title="技能" v-model="data.skills" />

    <!-- 项目 -->
    <EditableBlock title="项目经验" v-model="data.projects" />

    <!-- 工作 -->
    <EditableBlock title="工作经历" v-model="data.work" />

  </div>
</template>

<script setup>
import { reactive, watch } from 'vue'
import EditableBlock from './EditableBlock.vue'

const props = defineProps({
  modelValue: String
})

const emit = defineEmits(['update:modelValue'])

// 👉 简单解析（后期可AI结构化）
const data = reactive({
  name: '',
  skills: '',
  projects: '',
  work: ''
})

watch(
  () => props.modelValue,
  (val) => {
    // 简单拆分（你后期可以换成AI结构化）
    data.name = val.slice(0, 10)
    data.skills = val
    data.projects = val
    data.work = val
  },
  { immediate: true }
)

// 👉 回写
watch(data, () => {
  emit('update:modelValue', JSON.stringify(data))
})
</script>

<style scoped>
.resume {
  background: #fff;
  padding: 20px;
  border-radius: 10px;
}
</style>