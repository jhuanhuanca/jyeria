<script setup>
import AppNavbar from '../components/layout/AppNavbar.vue'
import PageMobileHeader from '../components/layout/PageMobileHeader.vue'
import AppFooter from '../components/layout/AppFooter.vue'
</script>

<template>
  <div>
    <PageMobileHeader title="Nosotros" />
    <AppNavbar variant="page" />
    <section class="page-hero">
      <div class="container">
        <h1>Nuestra <span class="text-danger">Historia</span></h1>
        <p>Más de 15 años creando joyas que celebran los momentos más importantes.</p>
      </div>
    </section>
    <section class="page-content">
      <div class="container">
        <p class="subtitle">
          En Jyerias fusionamos tradición artesanal con diseño contemporáneo. Cada pieza
          es elaborada con materiales certificados y acabados de alta joyería.
        </p>
        <router-link to="/comercio" class="btn btn-primary btn-rounded" style="margin-top: 1.5rem">
          Ver catálogo
        </router-link>
      </div>
    </section>
    <AppFooter />
  </div>
</template>
