<template>
  <div class="interview">
    <h3>面试准备</h3>

    <el-button type="primary" @click="generate">
      生成问题
    </el-button>

    <transition-group name="fade">
      <div class="card" v-for="(item,i) in list" :key="i">
        <p class="q">Q：{{ item.q }}</p>
        <p class="a">A：{{ item.a }}</p>
      </div>
    </transition-group>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const list = ref([])

const generate = () => {
  list.value.push({
    q: 'Vue响应式原理？',
    a: '基于Proxy实现依赖收集'
  })
}
</script>

<style scoped>
.interview {
  padding: 16px;
}

.card {
  background: white;
  padding: 14px;
  border-radius: 12px;
  margin-top: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.q {
  font-weight: bold;
}

.fade-enter-active {
  transition: all 0.3s;
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
</style>