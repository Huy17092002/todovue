<template>
  <div :class="darkMode ? 'dark' : ''">
    <div
      class="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 flex items-center justify-center p-4 sm:p-8 font-sans dark:bg-gray-900"
    >
      <div
        class="w-full max-w-3xl bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-10 border border-white/20 dark:bg-gray-800/70"
      >
        <!-- Header -->
        <div class="flex justify-between items-center mb-6">
          <h1
            class="text-3xl sm:text-5xl font-extrabold text-white drop-shadow-lg"
          >
            📝 Todo List
          </h1>
          <button
            @click="darkMode = !darkMode"
            class="bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition"
          >
            {{ darkMode ? "🌙 Dark" : "☀️ Light" }}
          </button>
        </div>

        <!-- Add Task -->
        <form
          @submit.prevent="addTask"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8"
        >
          <input
            v-model="text"
            placeholder="Task description..."
            class="h-12 col-span-1 sm:col-span-2 px-3 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-pink-400 shadow-sm"
          />
          <input
            type="date"
            v-model="deadline"
            class="h-12 px-3 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-pink-400 shadow-sm appearance-none"
          />
          <select
            v-model="priority"
            class="h-12 px-3 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-pink-400 shadow-sm"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button
            class="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition transform col-span-1 sm:col-span-2 lg:col-span-4"
          >
            ➕ Add Task
          </button>
        </form>

        <!-- Search & Filters -->
        <div class="flex flex-wrap gap-3 mb-6 justify-between items-center">
          <input
            v-model="search"
            placeholder="🔍 Search..."
            class="h-10 px-4 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-pink-400 shadow-sm flex-1"
          />
          <div class="flex gap-2">
            <button
              v-for="f in filters"
              :key="f"
              @click="filter = f"
              :class="[
                'px-4 py-2 rounded-full text-sm font-semibold transition shadow-md',
                filter === f
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                  : 'bg-white/30 text-white hover:bg-white/50',
              ]"
            >
              {{ f }}
            </button>
          </div>
        </div>

        <!-- Task List -->
        <ul
          class="space-y-4 max-h-[200px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-pink-500 scrollbar-track-transparent"
        >
          <li
            v-for="todo in filteredTodos"
            :key="todo.id"
            class="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 py-3 rounded-xl shadow-lg border-l-4 bg-white/20 backdrop-blur-md dark:bg-gray-700"
            :class="{
              'border-red-500': todo.priority === 'high',
              'border-yellow-500': todo.priority === 'medium',
              'border-green-500': todo.priority === 'low',
            }"
          >
            <div class="flex items-center gap-3">
              <input
                type="checkbox"
                v-model="todo.done"
                class="h-6 w-6 text-pink-500"
              />
              <span
                :class="[
                  'text-base sm:text-lg font-semibold',
                  todo.done
                    ? 'line-through text-gray-300'
                    : 'text-white dark:text-gray-100',
                ]"
              >
                {{ todo.text }}
              </span>
            </div>
            <div class="flex items-center gap-3 mt-3 sm:mt-0">
              <span class="text-xs sm:text-sm text-gray-200"
                >📅 {{ todo.deadline }}</span
              >

              <!-- Cảnh báo deadline -->
              <span
                v-if="deadlineWarning(todo)"
                class="px-2 py-1 rounded-full text-xs font-bold"
                :class="{
                  'bg-red-500 text-white': deadlineWarning(todo) === 'overdue',
                  'bg-yellow-500 text-black': deadlineWarning(todo) === 'soon',
                }"
              >
                {{
                  deadlineWarning(todo) === "overdue"
                    ? "⏰ Quá hạn"
                    : "⚠️ Sắp đến hạn"
                }}
              </span>

              <span
                class="px-3 py-1 rounded-full text-xs font-bold"
                :class="{
                  'bg-red-100 text-red-600': todo.priority === 'high',
                  'bg-yellow-100 text-yellow-600': todo.priority === 'medium',
                  'bg-green-100 text-green-600': todo.priority === 'low',
                }"
              >
                {{ todo.priority }}
              </span>
              <button
                @click="editTask(todo)"
                class="text-gray-300 hover:text-blue-400"
              >
                ✏️
              </button>
              <button
                @click="removeTask(todo.id)"
                class="text-gray-300 hover:text-red-400"
              >
                🗑
              </button>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";

const text = ref("");
const deadline = ref("");
const priority = ref("low");
const filter = ref("all");
const search = ref("");
const darkMode = ref(false);

// Load từ localStorage
const todos = ref(JSON.parse(localStorage.getItem("todos")) || []);

const filters = ["all", "active", "completed"];

function addTask() {
  if (text.value.trim()) {
    todos.value.push({
      id: Date.now(),
      text: text.value,
      deadline: deadline.value || "No deadline",
      priority: priority.value,
      done: false,
    });
    text.value = "";
    deadline.value = "";
    priority.value = "low";
  }
}

function removeTask(id) {
  todos.value = todos.value.filter((t) => t.id !== id);
}

function editTask(todo) {
  text.value = todo.text;
  deadline.value = todo.deadline;
  priority.value = todo.priority;
  // removeTask(todo.id);
}

// Lưu vào localStorage
watch(
  todos,
  (newTodos) => {
    localStorage.setItem("todos", JSON.stringify(newTodos));
  },
  { deep: true }
);

// Cảnh báo deadline
function deadlineWarning(todo) {
  if (!todo.deadline || todo.deadline === "No deadline") return null;

  const today = new Date();
  const due = new Date(todo.deadline);

  if (due < today) return "overdue";

  const diffDays = (due - today) / (1000 * 60 * 60 * 24);
  if (diffDays <= 2) return "soon";

  return null;
}

const filteredTodos = computed(() => {
  let result = todos.value;
  if (filter.value === "active") result = result.filter((t) => !t.done);
  if (filter.value === "completed") result = result.filter((t) => t.done);
  if (search.value.trim()) {
    result = result.filter((t) =>
      t.text.toLowerCase().includes(search.value.toLowerCase())
    );
  }
  return result.sort((a, b) => {
    // Sắp xếp theo deadline trước, rồi priority
    if (a.deadline !== "No deadline" && b.deadline !== "No deadline") {
      return new Date(a.deadline) - new Date(b.deadline);
    }
    const priorityOrder = { high: 1, medium: 2, low: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
});
</script>
