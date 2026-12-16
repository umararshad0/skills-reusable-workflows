import '@testing-library/jest-dom/vitest'

const values = new Map()

Object.defineProperty(window, 'localStorage', {
  value: {
    clear: () => values.clear(),
    getItem: (key) => values.has(key) ? values.get(key) : null,
    key: (index) => [...values.keys()][index] ?? null,
    removeItem: (key) => values.delete(key),
    setItem: (key, value) => values.set(key, String(value)),
    get length() {
      return values.size
    },
  },
})
