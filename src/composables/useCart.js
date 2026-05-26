import { ref, computed, watch } from 'vue'

const STORAGE_KEY = 'jyerias-cart'

const items = ref(loadFromStorage())
const isOpen = ref(false)

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

watch(
  items,
  (val) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
  },
  { deep: true }
)

export function useCart() {
  const count = computed(() =>
    items.value.reduce((sum, line) => sum + line.quantity, 0)
  )

  const subtotal = computed(() =>
    items.value.reduce((sum, line) => sum + line.price * line.quantity, 0)
  )

  const isEmpty = computed(() => items.value.length === 0)

  function openCart() {
    isOpen.value = true
  }

  function closeCart() {
    isOpen.value = false
  }

  function toggleCart() {
    isOpen.value = !isOpen.value
  }

  function addToCart(product, quantity = 1) {
    const existing = items.value.find((i) => i.id === product.id)
    if (existing) {
      existing.quantity += quantity
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        material: product.material,
        price: product.price,
        image: product.image,
        quantity,
      })
    }
    openCart()
  }

  function removeFromCart(productId) {
    items.value = items.value.filter((i) => i.id !== productId)
  }

  function updateQuantity(productId, quantity) {
    const line = items.value.find((i) => i.id === productId)
    if (!line) return
    if (quantity < 1) {
      removeFromCart(productId)
      return
    }
    line.quantity = quantity
  }

  function clearCart() {
    items.value = []
  }

  return {
    items,
    isOpen,
    count,
    subtotal,
    isEmpty,
    openCart,
    closeCart,
    toggleCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  }
}
