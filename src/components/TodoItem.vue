<template>
  <li
    class="flex items-center justify-between bg-white px-5 py-4 rounded-xl shadow hover:shadow-lg transition"
  >
    <label class="flex items-center gap-3">
      <input
        type="checkbox"
        :checked="todo.done"
        @change="$emit('toggle', todo.id)"
        class="h-5 w-5 text-indigo-600"
      />
      <span
        :class="[
          'text-lg font-medium',
          todo.done ? 'line-through text-gray-400' : 'text-gray-800',
        ]"
      >
        {{ todo.text }}
      </span>
    </label>
    <button
      @click="$emit('remove', todo.id)"
      class="text-gray-400 hover:text-red-500 transition"
    >
      🗑
    </button>
  </li>
</template>

<script setup>
defineProps({ todo: Object });
defineEmits(["toggle", "remove"]);
</script>
