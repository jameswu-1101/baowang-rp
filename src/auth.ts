import { useSyncExternalStore } from 'react'

const storageKey = 'baowang-rp-auth'
const accountName = 'superadmin'

let account = readAccount()
const listeners = new Set<() => void>()

function readAccount() {
  try {
    return localStorage.getItem(storageKey) === accountName ? accountName : ''
  } catch {
    return ''
  }
}

function emit() {
  listeners.forEach((listener) => listener())
}

export function login(username: string, password: string) {
  if (username.trim() !== accountName || password !== 'test1234') return false
  account = accountName
  try {
    localStorage.setItem(storageKey, account)
  } catch {
    // 瀏覽器擋住儲存時，這次工作階段仍視為已登入。
  }
  emit()
  return true
}

export function useAuthed() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => account === accountName,
  )
}
