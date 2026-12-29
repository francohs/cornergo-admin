import { defineStore } from 'pinia'
import { baseState, baseGetters, baseActions } from './base'

export const useClients = defineStore('clients', {
  state: () => ({
    ...baseState()
  }),

  getters: {
    ...baseGetters()
  },

  actions: {
    ...baseActions()
  }
})
