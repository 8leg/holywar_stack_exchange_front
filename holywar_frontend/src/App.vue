<script setup>
// Import our newly created component.
import BoardList from './components/BoardList.vue';
</script>

<template>
  <main>
    <BoardList />
  </main>
</template>

<style>
/* Global styles for the entire app */
body {
  background-color: #e9e9e9;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

main {
  padding: 1rem;
}
</style>