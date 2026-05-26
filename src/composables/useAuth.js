import { ref, computed, watch } from 'vue'

const STORAGE_KEY = 'jyerias-distributor-session'
const USERS_KEY = 'jyerias-distributors'

const user = ref(loadSession())
const authError = ref('')
const authLoading = ref(false)

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

watch(user, (val) => {
  if (val) localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
  else localStorage.removeItem(STORAGE_KEY)
})

export function useAuth() {
  const isAuthenticated = computed(() => !!user.value)

  function logout() {
    user.value = null
    authError.value = ''
  }

  async function login({ email, password, remember }) {
    authError.value = ''
    authLoading.value = true

    await delay(600)

    const users = loadUsers()
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )

    if (!found) {
      authError.value = 'Correo o contraseña incorrectos.'
      authLoading.value = false
      return false
    }

    const { password: _, ...safe } = found
    user.value = { ...safe, remember: !!remember }
    authLoading.value = false
    return true
  }

  async function register(payload) {
    authError.value = ''
    authLoading.value = true

    await delay(800)

    const users = loadUsers()

    if (users.some((u) => u.email.toLowerCase() === payload.email.toLowerCase())) {
      authError.value = 'Este correo ya está registrado como distribuidor.'
      authLoading.value = false
      return false
    }

    const newUser = {
      id: `dist-${Date.now()}`,
      company: payload.company,
      taxId: payload.taxId,
      fullName: payload.fullName,
      email: payload.email.toLowerCase(),
      phone: payload.phone,
      city: payload.city,
      password: payload.password,
      createdAt: new Date().toISOString(),
      tier: 'Distribuidor',
      discount: 15,
    }

    users.push(newUser)
    saveUsers(users)

    const { password: _, ...safe } = newUser
    user.value = safe
    authLoading.value = false
    return true
  }

  return {
    user,
    isAuthenticated,
    authError,
    authLoading,
    login,
    register,
    logout,
  }
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
