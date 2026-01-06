<template>
  <form @submit.prevent="submit" class="flex gap-3 mb-8">
    <input
      v-model="text"
      placeholder="Add a new task..."
      class="flex-1 border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm"
    />
    <button
      class="bg-green-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-600 transition"
    >
      ➕ Add
    </button>
  </form>
</template>
