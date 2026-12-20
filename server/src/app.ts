
import { Hono } from 'hono'

export type CoffeeType = 'hot' | 'iced' | 'frappé'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  description: string
  available: boolean
}

type CoffeeInput = {
  name?: unknown
  price?: unknown
  type?: unknown
  description?: unknown
  available?: unknown
}
export const app = new Hono().basePath('/api')

let coffees: Coffee[] = [
  {
    id: 1,
    name: 'Americano',
    price: 50,
    type: 'hot',
    description: 'กาแฟดำร้อน',
    available: true,
  },
  {
    id: 2,
    name: 'Latte',
    price: 60,
    type: 'iced',
    description: 'ลาเต้เย็น',
    available: true,
  },
  {
    id: 3,
    name: 'Mocha',
    price: 70,
    type: 'frappé',
    description: 'มอคค่าปั่น',
    available: true,
  },
]

let nextId = 4

// GET /api/coffees
app.get('/coffees', (c) => {
  return c.json(coffees)
})

// GET /api/coffees/:id
app.get('/coffees/:id', (c) => {
  const id = Number(c.req.param('id'))
  const coffee = coffees.find((item) => item.id === id)

  if (!coffee) {
    return c.json({ message: 'Coffee not found' }, 404)
  }

  return c.json(coffee)
})

// POST /api/coffees
app.post('/coffees', async (c) => {
  const body: CoffeeInput = await c.req.json<CoffeeInput>()

  if (
    typeof body.name !== 'string' ||
    !body.name.trim() ||
    typeof body.price !== 'number' ||
    typeof body.type !== 'string' ||
    !['hot', 'iced', 'frappé'].includes(body.type)
  ) {
    return c.json({ message: 'Invalid coffee data' }, 400)
  }

  if (
    body.description !== undefined &&
    typeof body.description !== 'string'
  ) {
    return c.json({ message: 'Invalid description' }, 400)
  }

  if (
    body.available !== undefined &&
    typeof body.available !== 'boolean'
  ) {
    return c.json({ message: 'Invalid available' }, 400)
  }

  const coffee: Coffee = {
    id: nextId++,
    name: body.name,
    price: body.price,
    type: body.type as CoffeeType,
    description: body.description ?? '',
    available: body.available ?? true,
  }

  coffees.push(coffee)

  return c.json(coffee, 201)
})

// PATCH /api/coffees/:id
app.patch('/coffees/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const coffee = coffees.find((item) => item.id === id)

  if (!coffee) {
    return c.json({ message: 'Coffee not found' }, 404)
  }

  const body: CoffeeInput = await c.req.json<CoffeeInput>()

  if (body.name !== undefined) {
    if (typeof body.name !== 'string' || !body.name.trim()) {
      return c.json({ message: 'Invalid name' }, 400)
    }
    coffee.name = body.name
  }

  if (body.price !== undefined) {
    if (typeof body.price !== 'number') {
      return c.json({ message: 'Invalid price' }, 400)
    }
    coffee.price = body.price
  }

  if (body.type !== undefined) {
    if (
      typeof body.type !== 'string' ||
      !['hot', 'iced', 'frappé'].includes(body.type)
    ) {
      return c.json({ message: 'Invalid type' }, 400)
    }
    coffee.type = body.type as CoffeeType
  }

  if (body.description !== undefined) {
    if (typeof body.description !== 'string') {
      return c.json({ message: 'Invalid description' }, 400)
    }
    coffee.description = body.description
  }

  if (body.available !== undefined) {
    if (typeof body.available !== 'boolean') {
      return c.json({ message: 'Invalid available' }, 400)
    }
    coffee.available = body.available
  }

  return c.json(coffee)
})

// DELETE /api/coffees/:id
app.delete('/coffees/:id', (c) => {
  const id = Number(c.req.param('id'))
  const index = coffees.findIndex((item) => item.id === id)

  if (index === -1) {
    return c.json({ message: 'Coffee not found' }, 404)
  }

  coffees.splice(index, 1)

  return c.json({ message: 'Coffee deleted successfully' })
})

export type AppType = typeof app
