<template>
  <div class="modern">
    <div class="header">张三</div>
    <div>{{ data }}</div>
  </div>
</template>
<script setup>
defineProps({ data: String })
</script>
<style scoped>
.modern {
  background: #f4f6f8;
  padding: 30px;
}

.header {
  font-size: 24px;
  color: #409eff;
}
</style>