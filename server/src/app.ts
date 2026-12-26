
import { Hono } from 'hono'
import { coffeesRoute } from './routes/coffees'

export const app = new Hono()
  .route('/api/coffees', coffeesRoute)

export type AppType = typeof app