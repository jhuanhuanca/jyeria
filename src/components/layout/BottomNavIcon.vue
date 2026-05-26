<script setup>
defineProps({
  name: {
    type: String,
    required: true,
  },
  active: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <svg
    class="bottom-nav-icon"
    :class="{ 'bottom-nav-icon--active': active }"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- Inicio -->
    <template v-if="name === 'home'">
      <path
        d="M4 10.5L12 4l8 6.5V19a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z"
        :stroke-width="active ? 2 : 1.75"
        stroke="currentColor"
        stroke-linejoin="round"
        :fill="active ? 'currentColor' : 'none'"
        fill-opacity="0.12"
      />
    </template>

    <!-- Comercio -->
    <template v-else-if="name === 'shop'">
      <path
        d="M6 8h12l-1.2 11H7.2L6 8Z"
        :stroke-width="active ? 2 : 1.75"
        stroke="currentColor"
        stroke-linejoin="round"
      />
      <path
        d="M9 8V6a3 3 0 0 1 6 0v2"
        :stroke-width="active ? 2 : 1.75"
        stroke="currentColor"
        stroke-linecap="round"
      />
      <circle v-if="active" cx="17" cy="10" r="2" fill="currentColor" />
    </template>

    <!-- Herramientas -->
    <template v-else-if="name === 'tools'">
      <path
        d="M14.5 6.5l3 3-7.2 7.2a2 2 0 0 1-2.8 0v0a2 2 0 0 1 0-2.8l7.2-7.2Z"
        :stroke-width="active ? 2 : 1.75"
        stroke="currentColor"
        stroke-linejoin="round"
      />
      <path
        d="M5 19l3-3"
        :stroke-width="active ? 2 : 1.75"
        stroke="currentColor"
        stroke-linecap="round"
      />
      <path
        d="M15 4l2 2"
        :stroke-width="active ? 2 : 1.75"
        stroke="currentColor"
        stroke-linecap="round"
      />
    </template>

    <!-- Oportunidad -->
    <template v-else-if="name === 'opportunity'">
      <path
        d="M12 3l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7L12 3Z"
        :stroke-width="active ? 2 : 1.75"
        stroke="currentColor"
        stroke-linejoin="round"
        :fill="active ? 'currentColor' : 'none'"
        fill-opacity="0.15"
      />
      <path
        v-if="active"
        d="M5 19c2-2 4.5-3 7-3s5 1 7 3"
        stroke-width="1.5"
        stroke="currentColor"
        stroke-linecap="round"
        opacity="0.5"
      />
    </template>

    <!-- Blog -->
    <template v-else-if="name === 'blog'">
      <path
        d="M6 4h9l3 3v13H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"
        :stroke-width="active ? 2 : 1.75"
        stroke="currentColor"
        stroke-linejoin="round"
        :fill="active ? 'currentColor' : 'none'"
        fill-opacity="0.08"
      />
      <path
        d="M15 4v3h3M8 12h8M8 16h5"
        :stroke-width="active ? 2 : 1.75"
        stroke="currentColor"
        stroke-linecap="round"
      />
    </template>

    <!-- Cuenta -->
    <template v-else-if="name === 'account'">
      <circle
        cx="12"
        cy="8"
        r="3.5"
        :stroke-width="active ? 2 : 1.75"
        stroke="currentColor"
        :fill="active ? 'currentColor' : 'none'"
        fill-opacity="0.12"
      />
      <path
        d="M5 20c0-3.3 3.1-5 7-5s7 1.7 7 5"
        :stroke-width="active ? 2 : 1.75"
        stroke="currentColor"
        stroke-linecap="round"
      />
    </template>
  </svg>
</template>

<style scoped>
.bottom-nav-icon {
  width: 24px;
  height: 24px;
  color: #9ca3af;
  transition: color 0.25s ease, transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.bottom-nav-icon--active {
  color: #f85c70;
  transform: translateY(-1px);
}
</style>
