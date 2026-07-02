<template>
  <h2 class="stitle">Skills</h2>
  <div>
    <span class="tag" v-for="(s, i) in skills" :key="s">
      {{ s }} <button @click="$emit('remove', i)">✕</button>
    </span>
  </div>
  <div class="field" style="margin-top:.6rem;display:flex;gap:.4rem">
    <input v-model="draft" placeholder="Add a skill" @keyup.enter="submit" />
    <button class="btn btn-add" @click="submit">Add</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

defineProps({
  skills: { type: Array, required: true },
});

const emit = defineEmits(['add', 'remove']);
const draft = ref('');

function submit() {
  if (draft.value.trim()) {
    emit('add', draft.value.trim());
    draft.value = '';
  }
}
</script>
