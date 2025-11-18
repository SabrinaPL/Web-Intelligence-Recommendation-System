<template>
  <div class="min-h-screen flex flex-col items-center justify-start bg-gray-900 text-gray-100 py-12 px-4">

    <!-- Buttons -->
    <div class="flex flex-wrap gap-4 justify-center mb-10">
      <button
         class="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 transition shadow-lg"
        @click="getTopMatchingUsers">
        Find top matching users
      </button>

      <button
        class="px-5 py-2.5 rounded-lg bg-green-600 hover:bg-green-700 transition shadow-lg"
        @click="getRecommendedMovies"
      >
        Find recommended movies
      </button>

      <button
        class="px-5 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 transition shadow-lg">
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
          <option v-for="user in users" :key="user.id" :value="user.id">
            {{ user.name }}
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
            <th v-for="header in tableHeaders" :key="header" class="px-4 py-3">{{ header }}</th>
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

import { fetchSimilarity, fetchRecommendations } from "../services/api";

const selectedUser = ref<number | null>(null);
const selectedSimilarityAlgo = ref<string>("euclidean");
const resultsText = ref<string>("");
const tableHeaders = ref(["Movie", "ID", "Score"]);

const users = ref([
  { id: 1, name: "Andy" },
  { id: 2, name: "Isabel" },
  { id: 3, name: "John" },
  { id: 4, name: "Angela" },
  { id: 5, name: "Will" },
  { id: 6, name: "Alicia" },
  { id: 7, name: "Billy" },
  { id: 8, name: "Rachel" }
]);

const tableData = ref<Array<{ title: string; id: number; score: number }>>([]);

const getRecommendedMovies = async () => {
  if (!selectedUser.value) return;

  try {
    const data = await fetchRecommendations(selectedUser.value, selectedSimilarityAlgo.value);

    tableHeaders.value = ["Movie", "ID", "Score"];

    tableData.value = data
      .slice(0, 3)  // Only display top 3
      .map((movie: any) => ({
        title: movie.movie_title,
        id: movie.movie_id,
        score: parseFloat(movie.recommendation_score)
      }));

    resultsText.value = "3";
  } catch (err) {
    console.error(err);
    resultsText.value = "Error fetching recommendations";
  }
};

const getTopMatchingUsers = async () => {
  if (!selectedUser.value) return;

  try {
    const data = await fetchSimilarity(selectedUser.value, selectedSimilarityAlgo.value);

    tableHeaders.value = ["User", "ID", "Score"];

    tableData.value = data
      .slice(0, 3)
      .map((user: any) => ({
        title: user.name,               
        id: user.user_id,                
        score: parseFloat(user.similarity_score)
      }));

    resultsText.value = "3";
  } catch (err) {
    console.error(err);
    resultsText.value = "Error fetching similarity";
  }
};

</script>
