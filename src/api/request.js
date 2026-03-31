import service from './index'

// GET
export const get = (url, params = {}) => {
  return service({
    url,
    method: 'get',
    params
  })
}

// POST
export const post = (url, data = {}) => {
  return service({
    url,
    method: 'post',
    data
  })
}

// PUT
export const put = (url, data = {}) => {
  return service({
    url,
    method: 'put',
    data
  })
}

// DELETE
export const del = (url, params = {}) => {
  return service({
    url,
    method: 'delete',
    params
  })
}