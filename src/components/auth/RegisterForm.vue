<script setup>
import { ref } from 'vue'
import { useAuth } from '../../composables/useAuth'

const emit = defineEmits(['success'])

const { register, authError, authLoading } = useAuth()

const form = ref({
  company: '',
  taxId: '',
  fullName: '',
  email: '',
  phone: '',
  city: '',
  password: '',
  confirmPassword: '',
  terms: false,
})

const showPassword = ref(false)
const localError = ref('')

const onSubmit = async () => {
  localError.value = ''

  if (form.value.password.length < 8) {
    localError.value = 'La contraseña debe tener al menos 8 caracteres.'
    return
  }
  if (form.value.password !== form.value.confirmPassword) {
    localError.value = 'Las contraseñas no coinciden.'
    return
  }
  if (!form.value.terms) {
    localError.value = 'Debes aceptar los términos para distribuidores.'
    return
  }

  const ok = await register({
    company: form.value.company.trim(),
    taxId: form.value.taxId.trim(),
    fullName: form.value.fullName.trim(),
    email: form.value.email.trim(),
    phone: form.value.phone.trim(),
    city: form.value.city.trim(),
    password: form.value.password,
  })

  if (ok) emit('success')
}
</script>

<template>
  <form class="auth-form auth-form--register" @submit.prevent="onSubmit">
    <div v-if="localError || authError" class="auth-form__alert" role="alert">
      <i class="ti-alert"></i> {{ localError || authError }}
    </div>

    <div class="auth-form__grid">
      <div class="auth-form__group">
        <label for="reg-company">Empresa / Joyería</label>
        <div class="auth-form__input-wrap">
          <i class="ti-briefcase"></i>
          <input id="reg-company" v-model="form.company" type="text" required placeholder="Nombre comercial" />
        </div>
      </div>

      <div class="auth-form__group">
        <label for="reg-tax">NIT / RUC</label>
        <div class="auth-form__input-wrap">
          <i class="ti-id-badge"></i>
          <input id="reg-tax" v-model="form.taxId" type="text" required placeholder="900.123.456-7" />
        </div>
      </div>
    </div>

    <div class="auth-form__group">
      <label for="reg-name">Nombre del contacto</label>
      <div class="auth-form__input-wrap">
        <i class="ti-user"></i>
        <input id="reg-name" v-model="form.fullName" type="text" required placeholder="Nombre y apellido" />
      </div>
    </div>

    <div class="auth-form__grid">
      <div class="auth-form__group">
        <label for="reg-email">Correo</label>
        <div class="auth-form__input-wrap">
          <i class="ti-email"></i>
          <input id="reg-email" v-model="form.email" type="email" required placeholder="correo@empresa.com" />
        </div>
      </div>

      <div class="auth-form__group">
        <label for="reg-phone">Teléfono</label>
        <div class="auth-form__input-wrap">
          <i class="ti-mobile"></i>
          <input id="reg-phone" v-model="form.phone" type="tel" required placeholder="+57 300 000 0000" />
        </div>
      </div>
    </div>

    <div class="auth-form__group">
      <label for="reg-city">Ciudad</label>
      <div class="auth-form__input-wrap">
        <i class="ti-location-pin"></i>
        <input id="reg-city" v-model="form.city" type="text" required placeholder="Bogotá, Medellín..." />
      </div>
    </div>

    <div class="auth-form__grid">
      <div class="auth-form__group">
        <label for="reg-password">Contraseña</label>
        <div class="auth-form__input-wrap">
          <i class="ti-lock"></i>
          <input
            id="reg-password"
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            required
            placeholder="Mín. 8 caracteres"
            autocomplete="new-password"
          />
        </div>
      </div>

      <div class="auth-form__group">
        <label for="reg-confirm">Confirmar</label>
        <div class="auth-form__input-wrap">
          <i class="ti-lock"></i>
          <input
            id="reg-confirm"
            v-model="form.confirmPassword"
            :type="showPassword ? 'text' : 'password'"
            required
            placeholder="Repite la contraseña"
            autocomplete="new-password"
          />
          <button
            type="button"
            class="auth-form__toggle-pwd"
            @click="showPassword = !showPassword"
          >
            <i :class="showPassword ? 'ti-na' : 'ti-eye'"></i>
          </button>
        </div>
      </div>
    </div>

    <label class="auth-form__check auth-form__check--terms">
      <input v-model="form.terms" type="checkbox" required />
      <span>
        Acepto el programa de distribuidores Jyerias y la
        <a href="#" @click.prevent>política de datos</a>.
      </span>
    </label>

    <button type="submit" class="btn btn-primary btn-rounded auth-form__submit" :disabled="authLoading">
      <span v-if="authLoading" class="auth-form__spinner"></span>
      {{ authLoading ? 'Creando cuenta...' : 'Registrarme como distribuidor' }}
    </button>
  </form>
</template>
