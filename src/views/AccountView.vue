<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import AppNavbar from '../components/layout/AppNavbar.vue'
import PageMobileHeader from '../components/layout/PageMobileHeader.vue'
import AppFooter from '../components/layout/AppFooter.vue'
import ScrollReveal from '../components/ui/ScrollReveal.vue'
import LoginForm from '../components/auth/LoginForm.vue'
import RegisterForm from '../components/auth/RegisterForm.vue'
import DistributorDashboard from '../components/auth/DistributorDashboard.vue'

const route = useRoute()
const router = useRouter()
const { isAuthenticated } = useAuth()

const mode = ref('login')
const showForgot = ref(false)

watch(
  () => route.query.tab,
  (tab) => {
    if (tab === 'registro') mode.value = 'register'
    else if (tab === 'login') mode.value = 'login'
  },
  { immediate: true }
)

const setMode = (m) => {
  mode.value = m
  showForgot.value = false
  router.replace({ query: m === 'register' ? { tab: 'registro' } : {} })
}

const onAuthSuccess = () => {
  router.replace('/cuenta')
}

const onForgot = () => {
  showForgot.value = true
}
</script>

<template>
  <div class="auth-page">
    <PageMobileHeader title="Cuenta distribuidor" />
    <AppNavbar variant="page" />

    <div class="auth-page__layout">
      <aside class="auth-page__brand">
        <ScrollReveal animation="fade-right">
          <router-link to="/" class="auth-page__logo">Jyerias</router-link>
          <p class="auth-page__tagline">Programa para distribuidores</p>
          <h1 class="auth-page__headline">
            Crece con <span class="text-danger">joyería de autor</span>
          </h1>
          <p class="auth-page__lead">
            Accede a precios mayoristas, catálogo exclusivo y herramientas digitales
            para impulsar tu negocio.
          </p>
          <ul class="auth-page__benefits">
            <li><i class="ti-check"></i> Hasta 15% de descuento en colecciones</li>
            <li><i class="ti-check"></i> Medidor de anillos y probador AR</li>
            <li><i class="ti-check"></i> Pedidos y seguimiento en línea</li>
            <li><i class="ti-check"></i> Material de marketing descargable</li>
          </ul>
        </ScrollReveal>
      </aside>

      <main class="auth-page__main">
        <ScrollReveal animation="fade-up">
          <div v-if="isAuthenticated" class="auth-card auth-card--panel">
            <DistributorDashboard />
          </div>

          <div v-else class="auth-card">
            <template v-if="showForgot">
              <button type="button" class="auth-card__back" @click="showForgot = false">
                <i class="ti-arrow-left"></i> Volver
              </button>
              <h2 class="auth-card__title">Recuperar acceso</h2>
              <p class="auth-card__sub">
                Ingresa tu correo y te enviaremos instrucciones para restablecer tu contraseña.
              </p>
              <form class="auth-form" @submit.prevent="showForgot = false">
                <div class="auth-form__group">
                  <label for="forgot-email">Correo</label>
                  <div class="auth-form__input-wrap">
                    <i class="ti-email"></i>
                    <input id="forgot-email" type="email" required placeholder="correo@empresa.com" />
                  </div>
                </div>
                <button type="submit" class="btn btn-primary btn-rounded auth-form__submit">
                  Enviar enlace
                </button>
              </form>
            </template>

            <template v-else>
              <div class="auth-card__tabs">
                <button
                  type="button"
                  :class="{ active: mode === 'login' }"
                  @click="setMode('login')"
                >
                  Iniciar sesión
                </button>
                <button
                  type="button"
                  :class="{ active: mode === 'register' }"
                  @click="setMode('register')"
                >
                  Registrarse
                </button>
              </div>

              <Transition name="auth-tab" mode="out-in">
                <div :key="mode">
                  <h2 class="auth-card__title">
                    {{ mode === 'login' ? 'Acceso distribuidores' : 'Únete a Jyerias' }}
                  </h2>
                  <p class="auth-card__sub">
                    {{
                      mode === 'login'
                        ? 'Ingresa con tu cuenta corporativa aprobada.'
                        : 'Completa el formulario. Validaremos tu solicitud en 24–48 h.'
                    }}
                  </p>

                  <LoginForm
                    v-if="mode === 'login'"
                    @success="onAuthSuccess"
                    @forgot="onForgot"
                  />
                  <RegisterForm v-else @success="onAuthSuccess" />
                </div>
              </Transition>
            </template>
          </div>
        </ScrollReveal>
      </main>
    </div>

    <AppFooter />
  </div>
</template>
