<template>
  <div class="wrap grid">
    <div class="panel">
      <h2 class="stitle">Personal</h2>
      <div class="field"><label>Full Name</label><input v-model="resume.name" /></div>
      <div class="field"><label>Job Title</label><input v-model="resume.title" /></div>
      <div class="field"><label>Summary</label><textarea v-model="resume.summary"></textarea></div>
      <div class="row2">
        <div class="field"><label>Email</label><input v-model="resume.email" /></div>
        <div class="field"><label>Phone</label><input v-model="resume.phone" /></div>
      </div>
      <div class="row2">
        <div class="field"><label>Location</label><input v-model="resume.location" /></div>
        <div class="field"><label>Website</label><input v-model="resume.website" /></div>
      </div>

      <ExperienceForm
        :items="resume.experience"
        @add="addExp"
        @remove="removeExp"
        @update="updateExp"
      />
      <EducationForm
        :items="resume.education"
        @add="addEdu"
        @remove="removeEdu"
        @update="updateEdu"
      />
      <SkillsForm :skills="resume.skills" @add="addSkill" @remove="removeSkill" />

      <h2 class="stitle">Accent Color</h2>
      <div class="swatches">
        <div
          v-for="c in accentColors"
          :key="c"
          class="sw"
          :class="{ on: resumeStore.accent === c }"
          :style="{ background: c }"
          @click="resumeStore.accent = c"
        ></div>
      </div>
      <router-link to="/preview" class="btn btn-add" style="text-decoration:none;display:inline-block">Preview →</router-link>
    </div>

    <div>
      <ResumePreview :resume="resume" :accent="resumeStore.accent" />
    </div>
  </div>
</template>

<script setup>
import { resumeStore, accentColors } from '../store/resumeStore.js';
import ExperienceForm from '../components/ExperienceForm.vue';
import EducationForm from '../components/EducationForm.vue';
import SkillsForm from '../components/SkillsForm.vue';
import ResumePreview from '../components/ResumePreview.vue';

const resume = resumeStore.resume;

function addExp() {
  resume.experience.push({ company: '', role: '', start: '', end: '', desc: '' });
}
function removeExp(i) {
  resume.experience.splice(i, 1);
}
function updateExp({ i, key, val }) {
  resume.experience[i][key] = val;
}

function addEdu() {
  resume.education.push({ school: '', degree: '', start: '', end: '', note: '' });
}
function removeEdu(i) {
  resume.education.splice(i, 1);
}
function updateEdu({ i, key, val }) {
  resume.education[i][key] = val;
}

function addSkill(s) {
  if (!resume.skills.includes(s)) resume.skills.push(s);
}
function removeSkill(i) {
  resume.skills.splice(i, 1);
}
</script>
