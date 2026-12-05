<template>
  <div class="flex w-fit gap-1 rounded-2xl bg-slate-100 px-4 py-3" role="status" aria-label="Assistant is typing">
    <span
      v-for="delay in [0, 150, 300]"
      :key="delay"
      class="h-2 w-2 animate-bounce rounded-full bg-cobalt-600"
      :style="{ animationDelay: `${delay}ms` }"
    />
  </div>
</template>
