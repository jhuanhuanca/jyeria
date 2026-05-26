<template>
  <section class="section" id="blog">
    <div class="container">
      <h2 class="mb-5">Últimas <span class="text-danger">Noticias</span></h2>
      <div class="row">
        <article v-for="post in posts" :key="post.title" class="blog-card">
          <div class="img-holder">
            <img :src="post.image" :alt="post.title" />
          </div>
          <div class="content-holder">
            <h6 class="title">{{ post.title }}</h6>
            <p class="post-details">
              <a href="#">Por: {{ post.author }}</a>
              <a href="#"><i class="ti-heart text-danger"></i> {{ post.likes }}</a>
              <a href="#"><i class="ti-comment"></i> {{ post.comments }}</a>
            </p>
            <p>{{ post.excerpt }}</p>
            <router-link to="/blog" class="read-more">
              Leer más <i class="ti-angle-double-right"></i>
            </router-link>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const posts = [
  {
    title: 'Cómo elegir el anillo de compromiso perfecto',
    author: 'Jyerias',
    likes: 234,
    comments: 45,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
    excerpt:
      'Guía completa sobre tallas, estilos de montura y certificación de diamantes para que tu propuesta sea inolvidable.',
  },
  {
    title: 'Tendencias en joyería 2025',
    author: 'Jyerias',
    likes: 456,
    comments: 78,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
    excerpt:
      'Oro rosa, diseños orgánicos y piezas apilables dominan las pasarelas. Descubre qué llevar esta temporada.',
  },
  {
    title: 'Cuidado de tus joyas en casa',
    author: 'Jyerias',
    likes: 189,
    comments: 32,
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80',
    excerpt:
      'Consejos profesionales para limpiar, guardar y mantener el brillo de oro, plata y piedras preciosas.',
  },
]
</script>
