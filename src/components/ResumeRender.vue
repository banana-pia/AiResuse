<template>
  <div class="resume-render">
    <Simple v-if="template === 'simple'" :data="data" />
    <Modern v-if="template === 'modern'" :data="data" />
    <Pro v-if="template === 'pro'" :data="data" />
  </div>
</template>

<script setup>
import Simple from './templates/Simple.vue'
import Modern from './templates/Modern.vue'
import Pro from './templates/Pro.vue'

defineProps({
  data: String,
  template: String
})
</script>

<style scoped>
.resume-render {
  background: #fff;
  padding: 20px;
  width: 100%;
  box-sizing: border-box;
}
</style>