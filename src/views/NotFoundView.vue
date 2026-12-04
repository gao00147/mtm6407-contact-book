<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="card empty">
    <h1>Page not found</h1>
    <p class="muted">The page you're looking for doesn't exist.</p>
    <RouterLink to="/" class="btn btn-primary">Back to contacts</RouterLink>
  </section>
</template>
