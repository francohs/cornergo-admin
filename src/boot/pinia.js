import { createPinia } from 'pinia'
import { defineBoot } from '@quasar/app-vite'

export default defineBoot(({ app }) => {
  app.use(createPinia())
})
