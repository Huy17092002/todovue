<template>
  <div class="flex gap-3 mb-6">
    <button
      v-for="f in filters"
      :key="f"
      @click="store.setFilter(f)"
      :class="[
        'px-5 py-2 rounded-full text-sm font-semibold transition shadow',
        store.filter === f
          ? 'bg-purple-600 text-white shadow-lg'
          : 'bg-white/30 text-white hover:bg-white/50',
      ]"
    >
      {{ f.charAt(0).toUpperCase() + f.slice(1) }}
    </button>
  </div>
</template>
