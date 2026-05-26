<script setup>
import { ref } from 'vue'
import { useAuth } from '../../composables/useAuth'

const emit = defineEmits(['success', 'forgot'])

const { login, authError, authLoading } = useAuth()

const email = ref('')
const password = ref('')
const remember = ref(true)
const showPassword = ref(false)

const onSubmit = async () => {
  const ok = await login({
    email: email.value.trim(),
    password: password.value,
    remember: remember.value,
  })
  if (ok) emit('success')
}
</script>

<template>
  <form class="auth-form" @submit.prevent="onSubmit">
    <div v-if="authError" class="auth-form__alert" role="alert">
      <i class="ti-alert"></i> {{ authError }}
    </div>

    <div class="auth-form__group">
      <label for="login-email">Correo corporativo</label>
      <div class="auth-form__input-wrap">
        <i class="ti-email"></i>
        <input
          id="login-email"
          v-model="email"
          type="email"
          placeholder="distribuidor@empresa.com"
          required
          autocomplete="email"
        />
      </div>
    </div>

    <div class="auth-form__group">
      <label for="login-password">Contraseña</label>
      <div class="auth-form__input-wrap">
        <i class="ti-lock"></i>
        <input
          id="login-password"
          v-model="password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="••••••••"
          required
          autocomplete="current-password"
        />
        <button
          type="button"
          class="auth-form__toggle-pwd"
          :aria-label="showPassword ? 'Ocultar' : 'Mostrar'"
          @click="showPassword = !showPassword"
        >
          <i :class="showPassword ? 'ti-na' : 'ti-eye'"></i>
        </button>
      </div>
    </div>

    <div class="auth-form__row">
      <label class="auth-form__check">
        <input v-model="remember" type="checkbox" />
        <span>Recordarme</span>
      </label>
      <button type="button" class="auth-form__link" @click="emit('forgot')">
        ¿Olvidaste tu contraseña?
      </button>
    </div>

    <button type="submit" class="btn btn-primary btn-rounded auth-form__submit" :disabled="authLoading">
      <span v-if="authLoading" class="auth-form__spinner"></span>
      {{ authLoading ? 'Ingresando...' : 'Iniciar sesión' }}
    </button>
  </form>
</template>
