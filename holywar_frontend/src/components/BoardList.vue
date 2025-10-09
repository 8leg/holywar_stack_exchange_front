<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';

// Create a reactive variable to hold our list of boards.
// 'ref' makes it a reactive reference, so Vue will update the
// template automatically when its value changes.
const boards = ref([]);
const error = ref(null);

// This function runs automatically after the component is added to the page.
onMounted(async () => {
  try {
    // Make a GET request to your backend API endpoint.
    const response = await axios.get('http://127.0.0.1:8000/boards/');

    // Update our 'boards' variable with the data from the response.
    // The backend JSON is { "boards": [{"board_name": "Technology"}, ...] }
    // or just [{"board_name": "Technology"}, ...]. We'll assume the latter.
    boards.value = response.data;
  } catch (err) {
    // If something goes wrong (e.g., server is down), we'll catch the error.
    console.error('Failed to fetch boards:', err);
    error.value = 'Could not load boards. Is the backend server running?';
  }
});
</script>

<template>
  <div class="board-list-container">
    <h1>Boards</h1>
    <div v-if="error" class="error-message">
      {{ error }}
    </div>

    <div v-else-if="boards.length === 0" class="loading-message">
      Loading boards...
    </div>

    <ul v-else class="board-list">
      <li v-for="board in boards" :key="board.board_name" class="board-item">
        <router-link :to="`/boards/${board.board_name}`">/{{ board.board_name }}/</router-link>
      </li>
    </ul>
  </div>
</template>

<style scoped>
/* 'scoped' means these styles will only apply to this component. */
.board-list-container {
  max-width: 600px;
  margin: 40px auto;
  padding: 20px;
  font-family: monospace;
  background-color: #f4f4f4;
  border: 1px solid #ddd;
  border-radius: 8px;
}

h1 {
  text-align: center;
  color: #333;
}

.board-list {
  list-style-type: none;
  padding: 0;
}

.board-item {
  background-color: #fff;
  padding: 15px;
  margin-bottom: 10px;
  border-radius: 4px;
  border-left: 5px solid #42b983; /* Vue green! */
  transition: transform 0.2s ease-in-out;
}

.board-item:hover {
  transform: translateX(5px);
  cursor: pointer;
}

.board-item a {
  text-decoration: none;
  color: #2c3e50;
  font-weight: bold;
}

.error-message, .loading-message {
  text-align: center;
  color: #d9534f;
  padding: 20px;
  background-color: #f2dede;
  border: 1px solid #ebccd1;
  border-radius: 4px;
}

.loading-message {
    color: #31708f;
    background-color: #d9edf7;
    border-color: #bce8f1;
}
</style>