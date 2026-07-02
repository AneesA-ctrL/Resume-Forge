<template>
  <div class="paper" id="resume-preview">
    <div class="rhead" :style="{ borderColor: accent }">
      <div class="rname">{{ resume.name || 'Your Name' }}</div>
      <div class="rtitle" :style="{ color: accent }">{{ resume.title }}</div>
      <div class="rcontact">
        <span v-if="resume.email">{{ resume.email }}</span>
        <span v-if="resume.phone">{{ resume.phone }}</span>
        <span v-if="resume.location">{{ resume.location }}</span>
        <span v-if="resume.website">{{ resume.website }}</span>
      </div>
    </div>
    <div class="rbody">
      <div>
        <div class="rsec" v-if="resume.skills.length">
          <div class="rsec-label" :style="{ color: accent }">Skills</div>
          <span class="rskill" v-for="s in resume.skills" :key="s" :style="{ color: accent }">{{ s }}</span>
        </div>
        <div class="rsec">
          <div class="rsec-label" :style="{ color: accent }">Contact</div>
          <div v-if="resume.email">{{ resume.email }}</div>
          <div v-if="resume.phone">{{ resume.phone }}</div>
          <div v-if="resume.location">{{ resume.location }}</div>
        </div>
      </div>
      <div>
        <div class="rsec" v-if="resume.summary">
          <div class="rsec-label" :style="{ color: accent }">Profile</div>
          <div style="font-size:.82rem;line-height:1.6;color:#444">{{ resume.summary }}</div>
        </div>
        <div class="rsec" v-if="resume.experience.length">
          <div class="rsec-label" :style="{ color: accent }">Experience</div>
          <div class="rentry" v-for="e in resume.experience" :key="e.company">
            <div class="rentry-top">
              <span class="rentry-org">{{ e.company }}</span>
              <span class="rentry-date">{{ e.start }}–{{ e.end }}</span>
            </div>
            <div class="rentry-role">{{ e.role }}</div>
            <div class="rentry-desc">{{ e.desc }}</div>
          </div>
        </div>
        <div class="rsec" v-if="resume.education.length">
          <div class="rsec-label" :style="{ color: accent }">Education</div>
          <div class="rentry" v-for="ed in resume.education" :key="ed.school">
            <div class="rentry-top">
              <span class="rentry-org">{{ ed.school }}</span>
              <span class="rentry-date">{{ ed.start }}–{{ ed.end }}</span>
            </div>
            <div class="rentry-role">{{ ed.degree }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  resume: { type: Object, required: true },
  accent: { type: String, required: true },
});
</script>
