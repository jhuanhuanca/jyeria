<script setup>
import AppNavbar from '../components/layout/AppNavbar.vue'
import PageMobileHeader from '../components/layout/PageMobileHeader.vue'
import AppFooter from '../components/layout/AppFooter.vue'

const posts = [
  {
    title: 'Cómo elegir el anillo de compromiso perfecto',
    date: '15 Mar 2025',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
    excerpt:
      'Tallas, monturas y certificación GIA: todo lo que debes saber antes de dar el sí.',
  },
  {
    title: 'Tendencias en joyería 2025',
    date: '2 Feb 2025',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
    excerpt: 'Oro rosa, formas orgánicas y joyas apilables marcan la temporada.',
  },
  {
    title: 'El valor de las esmeraldas colombianas',
    date: '10 Ene 2025',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80',
    excerpt: 'Historia, calidad y cómo identificar una esmeralda de origen certificado.',
  },
  {
    title: 'Cuidado profesional de tus joyas',
    date: '20 Dic 2024',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    excerpt: 'Limpieza, almacenamiento y cuándo acudir al taller para mantenimiento.',
  },
]
</script>

<template>
  <div>
    <PageMobileHeader title="Blog" />
    <AppNavbar variant="page" />
    <section class="page-hero">
      <div class="container">
        <h1>Blog <span class="text-danger">Jyerias</span></h1>
        <p>Consejos, tendencias y novedades del mundo de la alta joyería.</p>
      </div>
    </section>
    <section class="page-content">
      <div class="container">
        <article v-for="post in posts" :key="post.title" class="blog-card">
          <div class="img-holder">
            <img :src="post.image" :alt="post.title" />
          </div>
          <div class="content-holder">
            <h6 class="title">{{ post.title }}</h6>
            <p class="post-details"><a href="#">{{ post.date }}</a></p>
            <p>{{ post.excerpt }}</p>
            <a href="#" class="read-more">Leer más <i class="ti-angle-double-right"></i></a>
          </div>
        </article>
      </div>
    </section>
    <AppFooter />
  </div>
</template>
