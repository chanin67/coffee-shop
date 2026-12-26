
import { Hono } from 'hono'
import {
  CoffeeService,
  type CoffeeRepository,
  type CoffeeType,
  type NewCoffee,
} from '../services/CoffeeService'

const initialCoffees: NewCoffee[] = [
  {
    name: 'Americano',
    price: 50,
    type: 'hot',
    description: 'กาแฟดำร้อน',
    available: true,
  },
  {
    name: 'Latte',
    price: 60,
    type: 'iced',
    description: 'ลาเต้เย็น',
    available: true,
  },
  {
    name: 'Mocha',
    price: 70,
    type: 'frappe',
    description: 'มอคค่าปั่น',
    available: true,
  },
]

const service: CoffeeRepository = new CoffeeService(initialCoffees)

export const coffeesRoute = new Hono()

  // GET: แสดงกาแฟทั้งหมด
  .get('/', async (c) => {
    const coffees = await service.findAll()
    return c.json(coffees)
  })

  // GET: ค้นหากาแฟตาม ID
  .get('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const coffee = await service.findById(id)

    if (!coffee) {
      return c.json({ error: 'Coffee not found' }, 404)
    }

    return c.json(coffee)
  })

  // POST: เพิ่มกาแฟ
  .post('/', async (c) => {
    const body = await c.req.json<Record<string, unknown>>()

    if (
      typeof body.name !== 'string' ||
      body.name.length === 0 ||
      typeof body.price !== 'number' ||
      typeof body.type !== 'string' ||
      !['hot', 'iced', 'frappe'].includes(body.type)
    ) {
      return c.json({ error: 'Invalid coffee data' }, 400)
    }

    if (
      body.description !== undefined &&
      typeof body.description !== 'string'
    ) {
      return c.json({ error: 'Invalid description' }, 400)
    }

    if (
      body.available !== undefined &&
      typeof body.available !== 'boolean'
    ) {
      return c.json({ error: 'Invalid available' }, 400)
    }

    const newCoffee: NewCoffee = {
      name: body.name,
      price: body.price,
      type: body.type as CoffeeType,
      description:
        body.description === undefined ? '' : body.description as string,
      available:
        body.available === undefined ? true : body.available as boolean,
    }

    const coffee = await service.create(newCoffee)

    return c.json(coffee, 201)
  })

  // PATCH: แก้ไขกาแฟ
  .patch('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const body = await c.req.json<Record<string, unknown>>()

    if (
      body.name !== undefined &&
      (typeof body.name !== 'string' || body.name.length === 0)
    ) {
      return c.json({ error: 'Invalid name' }, 400)
    }

    if (
      body.price !== undefined &&
      typeof body.price !== 'number'
    ) {
      return c.json({ error: 'Invalid price' }, 400)
    }

    if (
      body.type !== undefined &&
      (
        typeof body.type !== 'string' ||
        !['hot', 'iced', 'frappe'].includes(body.type)
      )
    ) {
      return c.json({ error: 'Invalid type' }, 400)
    }

    if (
      body.description !== undefined &&
      typeof body.description !== 'string'
    ) {
      return c.json({ error: 'Invalid description' }, 400)
    }

    if (
      body.available !== undefined &&
      typeof body.available !== 'boolean'
    ) {
      return c.json({ error: 'Invalid available' }, 400)
    }

    const updates: Partial<NewCoffee> = {}

    if (body.name !== undefined) updates.name = body.name as string
    if (body.price !== undefined) updates.price = body.price as number
    if (body.type !== undefined) updates.type = body.type as CoffeeType
    if (body.description !== undefined) {
      updates.description = body.description as string
    }
    if (body.available !== undefined) {
      updates.available = body.available as boolean
    }

    const coffee = await service.update(id, updates)

    if (!coffee) {
      return c.json({ error: 'Coffee not found' }, 404)
    }

    return c.json(coffee)
  })

  // DELETE: ลบกาแฟ
.delete('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const deleted = await service.remove(id)

  if (!deleted) {
    return c.json({ error: 'Coffee not found' }, 404)
  }
  return c.body(null, 204)
})