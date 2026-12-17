import { useState } from 'react'

export default function useLocalStorage(key, initialValue = '') {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? initialValue : JSON.parse(saved)
    } catch {
      return initialValue
    }
  })

  function updateValue(nextValue) {
    setValue(nextValue)
    if (nextValue === null || nextValue === '') {
      localStorage.removeItem(key)
    } else {
      localStorage.setItem(key, JSON.stringify(nextValue))
    }
  }

  return [value, updateValue]
}
