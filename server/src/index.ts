import { serve } from '@hono/node-server'
import { app } from './app'

const port = Number(process.env.PORT) || 8081

console.log(`Server is running on port ${port}`)
console.log(`Local: http://localhost:${port}`)

serve({
  fetch: app.fetch,
  port,
})