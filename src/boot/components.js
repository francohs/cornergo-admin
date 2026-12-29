import { defineBoot } from '@quasar/app-vite'

export default defineBoot(({ app }) => {
  const components = import.meta.glob('../components/**/*.vue', { eager: true })
  const getComponentName = new RegExp(/[\w-]+?(?=\.)/)

  for (const path in components) {
    const componentName = getComponentName.exec(path)
    app.component(componentName[0], components[path].default)
  }
})
