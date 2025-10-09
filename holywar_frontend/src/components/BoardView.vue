<script setup>
import axios from 'axios';
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';

const threads = ref([]);
const error = ref(null);
const boardName = ref('');
const currentPage = ref(1);

// 'useRoute' gives us access to the current URL's state and parameters.
const route = useRoute();

// This is our main function to fetch data from the backend.
const fetchThreads = async () => {
  // Get parameters from the URL, e.g., 'Technology' and '2'.
  const name = route.params.boardname;
  const page = route.params.page || 1; // Default to page 1 if not present.

  boardName.value = name;
  currentPage.value = parseInt(page);
  error.value = null;
  threads.value = []; // Clear old threads while loading new ones

  try {
    const url = `http://localhost:8000/boards/${name}/${page}/`;
    const response = await axios.get(url);
    threads.value = response.data;
  } catch (err) {
    console.error('Failed to fetch threads:', err);
    error.value = `Could not load threads for /${name}/${page}. The board might not exist or the server is down.`;
  }
};

// 'watch' is a powerful feature that runs a function whenever a reactive
// value changes. Here, we watch the URL parameters. If they change
// (e.g., user clicks to page 2), we re-run our fetchThreads function.
watch(() => route.params, fetchThreads, { immediate: true });

// A helper function to format the timestamp.
const formatDate = (timestamp) => {
  return new Date(timestamp).toLocaleString();
};
</script>

<template>
  <div class="board-view-container">
    <h1>Welcome to /{{ boardName }}/</h1>

    <div v-if="error" class="error-message">{{ error }}</div>

    <div v-else-if="threads.length === 0" class="loading-message">Loading threads...</div>

    <div v-else>
      <div class="thread-list">
        <article v-for="thread in threads" :key="thread.name" class="thread-item">
          <div class="thread-header">
            <span class="thread-name">{{ thread.name }}</span>
            <span class="thread-meta">by Author #{{ thread.author_id }} at {{ formatDate(thread.time_of_creation) }}</span>
          </div>
          </article>
      </div>

      <nav class="pagination">
        <span>Pages:</span>
        <router-link
          v-for="i in 5"
          :key="i"
          :to="`/boards/${boardName}/${currentPage + i - 2}`"
          class="page-link"
          active-class="active-link"
        >
          {{ currentPage + i - 2 }}
        </router-link>
      </nav>
    </div>
  </div>
</template>


<style scoped>
.board-view-container {
  max-width: 800px;
  margin: 20px auto;
  padding: 20px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

h1 {
  text-align: center;
  font-family: monospace;
  border-bottom: 2px solid #eee;
  padding-bottom: 10px;
}

.thread-item {
  border: 1px solid #ddd;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 5px;
  background-color: #fafafa;
}

.thread-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
}

.thread-name {
  font-weight: bold;
  color: #005c9e;
}

.thread-meta {
  font-size: 0.8em;
  color: #666;
}

.pagination {
  text-align: center;
  margin-top: 30px;
  padding-top: 15px;
  border-top: 2px solid #eee;
}

.pagination span {
  margin-right: 10px;
  font-weight: bold;
}

.page-link {
  padding: 8px 12px;
  margin: 0 4px;
  text-decoration: none;
  color: #42b983;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.page-link:hover, .active-link {
  background-color: #42b983;
  color: white;
  border-color: #42b983;
}

.error-message, .loading-message {
  text-align: center;
  padding: 20px;
  margin-top: 20px;
  border-radius: 4px;
}

.error-message {
  color: #d9534f;
  background-color: #f2dede;
}

.loading-message {
    color: #31708f;
    background-color: #d9edf7;
}
</style>