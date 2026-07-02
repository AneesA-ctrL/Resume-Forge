<template>
  <div class="wrap" style="display:flex;flex-direction:column;align-items:center">
    <div class="toolbar" style="width:794px;max-width:100%">
      <router-link
        to="/build"
        class="btn"
        style="background:#fff;border:1px solid var(--line);text-decoration:none;color:var(--ink)"
      >← Edit</router-link>
      <button class="btn btn-print" @click="print">⬇ Print / Export PDF</button>
    </div>
    <ResumePreview :resume="resume" :accent="accent" />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { resumeStore } from '../store/resumeStore.js';
import ResumePreview from '../components/ResumePreview.vue';

const resume = resumeStore.resume;
const accent = computed(() => resumeStore.accent);

function print() {
  window.print();
}
</script>
