<template>
  <ul class="space-y-4">
    <TodoItem
      v-for="todo in store.filtered"
      :key="todo.id"
      :todo="todo"
      @toggle="store.toggle"
      @remove="store.remove"
    />
  </ul>
</template>

<script setup>
import { useTodos } from "../stores/todos";
import TodoItem from "./TodoItem.vue";

const store = useTodos();
</script>
