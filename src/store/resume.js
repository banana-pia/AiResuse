// 核心状态设计
import { defineStore } from 'pinia'

export const useResumeStore = defineStore('resume', {
  state: () => ({
    step: 'input', // input | processing | editing
    mode: '', // generate | optimize | enhance_generate

    originContent: '',
    resultContent: '',
    template: 'simple',// simple | modern | pro
    loadingText: '',
    history: []
  }),

  actions: {
    setStep(step) {
      this.step = step
    },

    setResult({ mode, origin, result }) {
      this.mode = mode
      this.originContent = origin
      this.resultContent = result

      this.history.push({
        time: Date.now(),
        result
      })
    }
  }
})