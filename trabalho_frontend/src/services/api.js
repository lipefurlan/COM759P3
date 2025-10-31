const DEFAULT_BASE_URL = 'http://localhost:5000'

const API_BASE_URL = (process.env.API_BASE_URL || DEFAULT_BASE_URL).replace(/\/$/, '')

class ApiError extends Error {
  constructor (message, status, payload) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.payload = payload
  }
}

async function request (path, { method = 'GET', body, headers, ...customConfig } = {}) {
  const config = {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...headers
    },
    ...customConfig
  }

  if (body !== undefined) {
    config.body = typeof body === 'string' ? body : JSON.stringify(body)
  }

  const response = await fetch(`${API_BASE_URL}${path}`, config)
  const contentType = response.headers.get('content-type') || ''
  let data

  if (contentType.includes('application/json')) {
    data = await response.json()
  } else {
    data = await response.text()
  }

  if (!response.ok) {
    const message = (data && data.mensagem) || response.statusText || 'Erro na requisição'
    throw new ApiError(message, response.status, data)
  }

  return data
}

export function fetchMidias (userId) {
  return request(`/list/${userId}`)
}

export function createMidia (payload) {
  return request('/create', { method: 'POST', body: payload })
}

export function fetchSugestoes (query) {
  const encodedQuery = encodeURIComponent(query)
  return request(`/tmdb?q=${encodedQuery}`)
}

export function authenticate (credentials) {
  return request('/login', { method: 'POST', body: credentials })
}

export function cadastrarUsuario (payload) {
  return request('/cadastro', { method: 'POST', body: payload })
}

export function buscarMidia (id) {
  return request(`/getid/${id}`)
}

export function atualizarMidia (payload) {
  return request('/update', { method: 'POST', body: payload })
}

export function removerMidia (id) {
  return request(`/delete/${id}`)
}

export function buscarUsuario (id) {
  return request(`/getuser/${id}`)
}

export function atualizarUsuario (payload) {
  return request('/updateuser', { method: 'POST', body: payload })
}

export { ApiError }
