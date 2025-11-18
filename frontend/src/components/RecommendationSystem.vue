<template>
  <div class="min-h-screen flex flex-col items-center justify-start bg-gray-900 text-gray-100 py-12 px-4">

    <!-- Buttons -->
    <div class="flex flex-wrap gap-4 justify-center mb-10">
      <button
        class="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 transition shadow-lg"
      >
        Find top matching users
      </button>

      <button
        class="px-5 py-2.5 rounded-lg bg-green-600 hover:bg-green-700 transition shadow-lg"
      >
        Find recommended movies
      </button>

      <button
        class="px-5 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 transition shadow-lg"
      >
        Find recommendations, item-based
      </button>
    </div>

    <!-- Dropdown row -->
    <div class="w-full max-w-3xl flex flex-wrap items-center justify-center gap-6 mb-10">

      <!-- User dropdown -->
      <div class="flex flex-col items-start">
        <label class="mb-1 text-sm">User:</label>
        <select
          v-model="selectedUser"
          class="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
        >
          <option v-for="u in users" :key="u.id" :value="u.id">
            {{ u.name }}
          </option>
        </select>
      </div>

      <!-- Similarity dropdown -->
      <div class="flex flex-col items-start">
        <label class="mb-1 text-sm">Similarity:</label>
        <select
          v-model="selectedSimilarityAlgo"
          class="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
        >
          <option value="pearson">Pearson</option>
          <option value="euclidean">Euclidean</option>
        </select>
      </div>

      <!-- Results textbox -->
      <div class="flex flex-col items-start">
        <label class="mb-1 text-sm">Results:</label>
        <input
          type="text"
          v-model="resultsText"
          class="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 w-48 focus:ring-2 focus:ring-blue-500"
          placeholder="—"
        />
      </div>
    </div>

    <!-- Table -->
    <div class="w-full max-w-3xl overflow-x-auto">
      <table class="w-full text-left border-collapse bg-gray-800 rounded-xl overflow-hidden shadow-lg">
        <thead class="bg-gray-700 text-gray-300 uppercase text-sm">
          <tr>
            <th class="px-4 py-3">Movie</th>
            <th class="px-4 py-3">ID</th>
            <th class="px-4 py-3">Score</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="movie in tableData"
            :key="movie.id"
            class="border-b border-gray-700 hover:bg-gray-750 transition"
          >
            <td class="px-4 py-3">{{ movie.title }}</td>
            <td class="px-4 py-3">{{ movie.id }}</td>
            <td class="px-4 py-3">{{ movie.score }}</td>
          </tr>

          <!-- If empty -->
          <tr v-if="tableData.length === 0">
            <td colspan="3" class="text-center py-6 text-gray-400">
              No data available
            </td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const selectedUser = ref<number | null>(null);
const selectedSimilarityAlgo = ref<string>("euclidean");
const resultsText = ref<string>("");

const users = ref([
  { id: 1, name: "User A" },
  { id: 2, name: "User B" },
  { id: 3, name: "User C" }
]);

const tableData = ref([
  { title: "The Night Listener", id: 6, score: 3.5003 },
  { title: "Lady in the Water", id: 1, score: 2.7561 },
  { title: "Just My Luck", id: 3, score: 2.4620 }
]);
</script>
