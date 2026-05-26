import { ref, watch } from 'vue'

const STORAGE_KEY = 'jyerias-ring-history'
const history = ref(load())

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

watch(
  history,
  (val) => localStorage.setItem(STORAGE_KEY, JSON.stringify(val.slice(0, 10))),
  { deep: true }
)

export function useRingMeasureHistory() {
  function add(entry) {
    history.value.unshift({
      ...entry,
      date: new Date().toISOString(),
    })
    if (history.value.length > 10) history.value.length = 10
  }

  function clear() {
    history.value = []
  }

  return { history, add, clear }
}
