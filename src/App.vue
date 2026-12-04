<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink to="/" class="logo">
        <span class="logo-mark">CB</span>
        <span>Contact Book</span>
      </RouterLink>
      <RouterLink :to="{ name: 'new' }" class="btn btn-primary">+ New Contact</RouterLink>
    </div>
  </header>

  <main class="container">
    <RouterView />
  </main>

  <footer class="site-footer container">
    <p>Contact Book · Vue 3 + Vue Router + Vite</p>
  </footer>
</template>
