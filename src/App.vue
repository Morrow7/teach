<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
</script>

<template>
  <AppHeader />
  <main class="main">
    <RouterView />
  </main>
</template>

<style>
/* 全局基础重置 */
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
    sans-serif;
  background: #f8f9fa;
  color: #333;
}

.main {
  min-height: calc(100vh - 64px);
}
</style>
