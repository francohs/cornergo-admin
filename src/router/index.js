import { defineRouter } from '@quasar/app-vite'
import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory
} from 'vue-router'
import routes from './routes'
import { useAuth } from '../stores/auth'
import notify from 'tools/notify'

/*
 * If not building with SSR mode, you can
 * directly export the Router instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Router instance.
 */

export default defineRouter(function (/* { store, ssrContext } */) {
  const createHistory = import.meta.env.QUASAR_SERVER
    ? createMemoryHistory
    : import.meta.env.QUASAR_VUE_ROUTER_MODE === 'history'
    ? createWebHistory
    : createWebHashHistory

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,

    // Leave this as is and make changes in quasar.conf.js instead!
    // quasar.conf.js -> build -> vueRouterMode
    // quasar.conf.js -> build -> publicPath
    history: createHistory(
      import.meta.env.QUASAR_MODE === 'ssr' ? void 0 : import.meta.env.QUASAR_VUE_ROUTER_BASE
    )
  })

  Router.beforeEach((to, from, next) => {
    const auth = useAuth()

    if (to.matched.some(record => record.meta.requiresAuth)) {
      if (!auth.isLogged) {
        notify.info('Primero debes ingresar')
        next('/login')
      }
      if (to.meta.requiresAdmin) {
        if (!auth.user.isAdmin) {
          notify.warning('Acceso no autorizado')
          next('/')
        }
      }
    }
    next()
  })

  return Router
})
