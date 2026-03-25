<template>
  <div class="block">
    <h4>{{ title }}</h4>

    <div v-if="!editing" @click="editing = true" class="text">
      {{ modelValue || '点击编辑' }}
    </div>

    <el-input
      v-else
      v-model="localValue"
      type="textarea"
      @blur="save"
    />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: String,
  title: String
})

const emit = defineEmits(['update:modelValue'])

const editing = ref(false)
const localValue = ref(props.modelValue)

watch(() => props.modelValue, v => localValue.value = v)

const save = () => {
  editing.value = false
  emit('update:modelValue', localValue.value)
}
</script>

<style scoped>
.block {
  margin-bottom: 20px;
}

.text {
  padding: 10px;
  background: #fafafa;
  cursor: pointer;
}
</style>