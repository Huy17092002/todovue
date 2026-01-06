import { defineStore } from "pinia";

export const useTodos = defineStore("todos", {
  state: () => ({
    items: [], // luôn là mảng rỗng ban đầu
    filter: "all", // trạng thái lọc mặc định
  }),
  getters: {
    filtered(state) {
      if (!Array.isArray(state.items)) return [];
      if (state.filter === "active") return state.items.filter((t) => !t.done);
      if (state.filter === "completed")
        return state.items.filter((t) => t.done);
      return state.items;
    },
  },
  actions: {
    add(text) {
      this.items.push({
        id: Date.now(),
        text,
        done: false,
        priority: this.randomPriority(),
      });
    },
    toggle(id) {
      const t = this.items.find((t) => t.id === id);
      if (t) t.done = !t.done;
    },
    remove(id) {
      this.items = this.items.filter((t) => t.id !== id);
    },
    setFilter(f) {
      this.filter = f;
    },
    randomPriority() {
      return ["low", "medium", "high"][Math.floor(Math.random() * 3)];
    },
  },
});
