<template>
  <div class="pro">
    <h1>张三</h1>
    <hr />
    <p>{{ data }}</p>
  </div>
</template>
<script setup>
defineProps({ data: String })
</script>
<style scoped>
.pro {
  font-family: serif;
  padding: 30px;
}
</style>