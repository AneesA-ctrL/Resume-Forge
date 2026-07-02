import { reactive } from 'vue';

export const resumeStore = reactive({
  resume: {
    name: 'Alexandra Chen',
    title: 'Senior UX Designer',
    summary: 'Product designer with 8+ years crafting research-driven, accessible digital experiences.',
    email: 'alex@email.com',
    phone: '+1 555 012 3456',
    location: 'San Francisco, CA',
    website: 'linkedin.com/in/alexchen',
    experience: [
      { company: 'Stripe', role: 'Senior UX Designer', start: 'Mar 2021', end: 'Present', desc: 'Led merchant dashboard redesign, +34% task completion.' },
    ],
    education: [
      { school: 'Carnegie Mellon', degree: 'M.Des. Interaction Design', start: '2016', end: '2018', note: '' },
    ],
    skills: ['Figma', 'Design Systems', 'User Research'],
  },
  accent: '#b5432e',
});

export const accentColors = ['#b5432e', '#2c3e7a', '#1a7a4a', '#7a4a1a', '#5a2a7a', '#1a5a7a'];
