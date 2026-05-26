<template>
  <section class="section bg-custom-gray" id="colecciones-home">
    <div class="container">
      <h2 class="mb-5"><span class="text-danger">Colecciones</span> Destacadas</h2>
      <div class="row align-items-center">
        <div
          v-for="pack in packs"
          :key="pack.title"
          class="col-md-6 col-lg-3"
        >
          <div
            class="price-card text-center mb-4"
            :class="{ 'price-card-requried': pack.featured }"
          >
            <h3 class="price-card-title">{{ pack.title }}</h3>
            <div class="price-card-cost">
              <span class="num">{{ pack.price }}</span>
              <span class="date">{{ pack.unit }}</span>
            </div>
            <ul class="list">
              <li v-for="item in pack.features" :key="item" class="list-item">
                {{ item }}
              </li>
            </ul>
            <router-link to="/colecciones" class="btn btn-primary btn-rounded w-lg">
              Ver más
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const packs = [
  {
    title: 'Esencia',
    price: 'Desde $89',
    unit: 'COP miles',
    features: ['Plata 925', 'Diseños minimalistas', 'Empaque estándar', 'Garantía 6 meses'],
    featured: false,
  },
  {
    title: 'Elegance',
    price: 'Desde $250',
    unit: 'COP miles',
    features: ['Oro 10K laminado', 'Piedras semipreciosas', 'Estuche premium', 'Garantía 1 año'],
    featured: false,
  },
  {
    title: 'Prestige',
    price: 'Desde $890',
    unit: 'COP miles',
    features: ['Oro 18K', 'Diamantes certificados', 'Diseño exclusivo', 'Garantía de por vida'],
    featured: true,
  },
  {
    title: 'Royal',
    price: 'A medida',
    unit: 'Consultar',
    features: ['Platino y gemas raras', 'Pieza única', 'Asesoría VIP', 'Certificado de autenticidad'],
    featured: false,
  },
]
</script>
