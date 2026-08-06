import { defineBoot } from '#q-app/wrappers'

export default defineBoot(({ app }) => {
  app.config.errorHandler = (error, vm, info) => {
    console.error(`InfoError: ${info}`)
    console.error(error)
  }
})
