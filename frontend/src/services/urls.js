const siteUrl = 'https://laalejagricole.skaiiservice.com'
const configuredUrl = import.meta.env?.VITE_API_URL?.trim().replace(/\/+$/, '')
const localHost = /^(?:https?:)?\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?(?=\/|$)/i

export const apiUrl = configuredUrl && !(import.meta.env?.PROD && localHost.test(configuredUrl))
  ? configuredUrl
  : siteUrl + '/api'

const storageBase = apiUrl.replace(/\/api$/, '') + '/storage/'

export function storageUrl(value) {
  const path = String(value).replace(localHost, '')
  if (/^(?:https?:)?\/\//i.test(path)) return path
  return storageBase + path.replace(/^\/+/, '').replace(/^storage\//, '')
}
