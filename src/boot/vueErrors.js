import { defineBoot } from '@quasar/app-vite'

export default defineBoot(({ app }) => {
  app.config.errorHandler = (error, vm, info) => {
    console.error(`InfoError: ${info}`)
    console.error(error)
  }
})
