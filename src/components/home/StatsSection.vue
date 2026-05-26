<template>
  <section class="section bg-dark text-center">
    <div class="container">
      <div class="row text-center">
        <div class="col-md-6 col-lg-3" v-for="stat in stats" :key="stat.label">
          <div class="stat-block">
            <div class="stat-icon">
              <i :class="stat.icon"></i>
            </div>
            <div class="stat-info">
              <h1 class="text-danger font-weight-bold font40">{{ stat.value }}</h1>
              <p class="text-light mb-1">{{ stat.label }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const stats = [
  { icon: 'ti-time', value: '15+', label: 'Años de experiencia' },
  { icon: 'ti-diamond', value: '2K+', label: 'Piezas creadas' },
  { icon: 'ti-face-smile', value: '98%', label: 'Clientes satisfechos' },
  { icon: 'ti-heart', value: '500+', label: 'Compromisos sellados' },
]
</script>
