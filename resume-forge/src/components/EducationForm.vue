<template>
  <h2 class="stitle">Education</h2>
  <div class="card" v-for="(edu, i) in items" :key="i">
    <button class="btn-x" @click="$emit('remove', i)">✕</button>
    <b>{{ edu.school || 'School ' + (i + 1) }}</b>
    <div class="field">
      <label>School</label>
      <input :value="edu.school" @input="emitUpdate(i, 'school', $event.target.value)" />
    </div>
    <div class="field">
      <label>Degree</label>
      <input :value="edu.degree" @input="emitUpdate(i, 'degree', $event.target.value)" />
    </div>
    <div class="row2">
      <div class="field">
        <label>Start</label>
        <input :value="edu.start" @input="emitUpdate(i, 'start', $event.target.value)" />
      </div>
      <div class="field">
        <label>End</label>
        <input :value="edu.end" @input="emitUpdate(i, 'end', $event.target.value)" />
      </div>
    </div>
  </div>
  <button class="btn btn-add" @click="$emit('add')">＋ Add Education</button>
</template>

<script setup>
defineProps({
  items: { type: Array, required: true },
});

const emit = defineEmits(['add', 'remove', 'update']);

function emitUpdate(i, key, val) {
  emit('update', { i, key, val });
}
</script>
