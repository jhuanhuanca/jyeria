<template>
  <section class="section" id="servicios">
    <div class="container">
      <h2 class="mb-5 pb-4"><span class="text-danger">Nuestros</span> Servicios</h2>
      <div class="row">
        <div
          v-for="service in services"
          :key="service.title"
          class="col-md-4 col-sm-6"
        >
          <div class="card mb-5">
            <div class="card-header has-icon">
              <i :class="[service.icon, 'text-danger']" aria-hidden="true"></i>
            </div>
            <div class="card-body px-4 py-3" style="padding: 1rem 1.5rem 1.25rem">
              <h5 class="mb-3 card-title" style="color: #343a40">{{ service.title }}</h5>
              <p class="subtitle">{{ service.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const services = [
  {
    icon: 'ti-diamond',
    title: 'Diseño a medida',
    description:
      'Creamos la joya de tus sueños desde cero. Bocetos personalizados, selección de gemas y aprobación en cada etapa del proceso artesanal.',
  },
  {
    icon: 'ti-heart',
    title: 'Anillos de compromiso',
    description:
      'Asesoría integral para el momento más especial. Diamantes certificados, monturas exclusivas y entrega en estuche de lujo.',
  },
  {
    icon: 'ti-gift',
    title: 'Regalos corporativos',
    description:
      'Piezas elegantes para empresas y eventos. Grabado láser, empaques premium y volúmenes adaptados a tu presupuesto.',
  },
  {
    icon: 'ti-reload',
    title: 'Reparación y mantenimiento',
    description:
      'Restauración de piezas antiguas, cambio de engastes, limpieza ultrasónica y pulido profesional para que luzcan como nuevas.',
  },
  {
    icon: 'ti-stats-up',
    title: 'Tasación certificada',
    description:
      'Valoración experta de joyas y piedras preciosas con informe detallado para seguros, herencias o venta.',
  },
  {
    icon: 'ti-headphone-alt',
    title: 'Asesoría VIP',
    description:
      'Citas privadas en showroom, atención personalizada y envío seguro a nivel nacional con seguro incluido.',
  },
]
</script>
