import socket from 'socket.io-client'

// const baseURL = 'http://localhost:3015'
// if (import.meta.env.QUASAR_PROD) {
//   baseURL = 'https://cornergo-api.herokuapp.com'
// }

const io = socket(import.meta.env.API_URL)

export { io }
