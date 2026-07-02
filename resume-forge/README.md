# Resume Forge

Vue 3 + Vite resume generator, built with **props, emits, and Vue Router**.

## Setup (in VS Code terminal)

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Structure

```
resume-forge/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── assets/
    │   └── styles.css
    ├── components/
    │   ├── ExperienceForm.vue    (props: items | emits: add, remove, update)
    │   ├── EducationForm.vue     (props: items | emits: add, remove, update)
    │   ├── SkillsForm.vue        (props: skills | emits: add, remove)
    │   └── ResumePreview.vue     (props: resume, accent — read only)
    ├── views/
    │   ├── Home.vue
    │   ├── Build.vue             (wires forms to the store via props/emit)
    │   └── Preview.vue
    ├── router/
    │   └── index.js              (routes: /, /build, /preview)
    ├── store/
    │   └── resumeStore.js        (shared reactive state)
    ├── App.vue
    └── main.js
```

## Concepts

- **Props**: parent views pass data down (`:items`, `:resume`, `:accent`).
- **Emits**: form components never mutate props directly — they `emit('add' | 'remove' | 'update', payload)` and `Build.vue` applies the change to the store.
- **Router**: `vue-router` with `createWebHistory`, three named routes, `<router-link>` / `<router-view>` in `App.vue`.
