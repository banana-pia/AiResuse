<template>
  <div>
    <h1>张三</h1>
    <p>{{ data }}</p>
  </div>
</template>

<script setup>
defineProps({ data: String })
</script>