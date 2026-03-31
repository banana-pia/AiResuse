import { post } from '../request'


export const optimizeResume = (data) => {
  return post('/api/task', data)
}

export const getTask = (taskId) => {
  return get(`/api/task/${taskId}`)
}
