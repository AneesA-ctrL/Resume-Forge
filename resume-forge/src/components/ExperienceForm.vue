<template>
  <h2 class="stitle">Experience</h2>
  <div class="card" v-for="(exp, i) in items" :key="i">
    <button class="btn-x" @click="$emit('remove', i)">✕</button>
    <b>{{ exp.company || 'Company ' + (i + 1) }}</b>
    <div class="field">
      <label>Company</label>
      <input :value="exp.company" @input="emitUpdate(i, 'company', $event.target.value)" />
    </div>
    <div class="field">
      <label>Role</label>
      <input :value="exp.role" @input="emitUpdate(i, 'role', $event.target.value)" />
    </div>
    <div class="row2">
      <div class="field">
        <label>Start</label>
        <input :value="exp.start" @input="emitUpdate(i, 'start', $event.target.value)" />
      </div>
      <div class="field">
        <label>End</label>
        <input :value="exp.end" @input="emitUpdate(i, 'end', $event.target.value)" />
      </div>
    </div>
    <div class="field">
      <label>Description</label>
      <textarea :value="exp.desc" @input="emitUpdate(i, 'desc', $event.target.value)"></textarea>
    </div>
  </div>
  <button class="btn btn-add" @click="$emit('add')">＋ Add Experience</button>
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
