<script setup>
import { useRouter } from 'vue-router'
import { useAuth } from '../../composables/useAuth'

const router = useRouter()
const { user, logout } = useAuth()

const onLogout = () => {
  logout()
  router.replace('/cuenta')
}
</script>

<template>
  <div class="dist-panel">
    <div class="dist-panel__welcome">
      <div class="dist-panel__avatar">
        {{ user?.fullName?.charAt(0) || 'D' }}
      </div>
      <div>
        <p class="dist-panel__greeting">Bienvenido de nuevo</p>
        <h2>{{ user?.fullName }}</h2>
        <p class="dist-panel__company">{{ user?.company }}</p>
      </div>
    </div>

    <div class="dist-panel__stats">
      <div class="dist-panel__stat">
        <span class="dist-panel__stat-value">{{ user?.discount }}%</span>
        <span class="dist-panel__stat-label">Descuento activo</span>
      </div>
      <div class="dist-panel__stat">
        <span class="dist-panel__stat-value">{{ user?.tier }}</span>
        <span class="dist-panel__stat-label">Nivel</span>
      </div>
      <div class="dist-panel__stat">
        <span class="dist-panel__stat-value">24/7</span>
        <span class="dist-panel__stat-label">Soporte</span>
      </div>
    </div>

    <ul class="dist-panel__info">
      <li><i class="ti-email"></i> {{ user?.email }}</li>
      <li><i class="ti-mobile"></i> {{ user?.phone }}</li>
      <li><i class="ti-location-pin"></i> {{ user?.city }}</li>
      <li><i class="ti-id-badge"></i> NIT {{ user?.taxId }}</li>
    </ul>

    <div class="dist-panel__actions">
      <router-link to="/comercio" class="btn btn-primary btn-rounded">
        <i class="ti-shopping-cart"></i> Catálogo mayorista
      </router-link>
      <router-link to="/herramientas" class="btn btn-outline-danger btn-rounded">
        Herramientas
      </router-link>
      <button type="button" class="dist-panel__logout" @click="onLogout">
        Cerrar sesión
      </button>
    </div>
  </div>
</template>
