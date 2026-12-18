
import { describe, it, expect } from 'vitest'
import { app } from '../app'

describe('Coffee API', () => {

  // ก. GET ต้องได้ 200 และข้อมูลเป็น Array
  it('GET /api/coffees should return an array', async () => {
    const res = await app.request('/api/coffees')

    expect(res.status).toBe(200)

    const data = await res.json()

    expect(Array.isArray(data)).toBe(true)
  })

  // ข. POST ต้องได้ 201 และ GET ข้อมูลตาม ID ได้
  it('POST should create coffee and GET by ID', async () => {
    const res = await app.request('/api/coffees', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test Coffee',
        price: 80,
        type: 'iced',
        description: 'Test description',
        available: true,
      }),
    })

    expect(res.status).toBe(201)

    const coffee = await res.json()

    expect(coffee.name).toBe('Test Coffee')
    expect(coffee.price).toBe(80)

    const getRes = await app.request(
      `/api/coffees/${coffee.id}`,
    )

    expect(getRes.status).toBe(200)

    const foundCoffee = await getRes.json()

    expect(foundCoffee.id).toBe(coffee.id)
  })

  // ค. POST ข้อมูลไม่ครบ ต้องได้ 400
  it('POST invalid coffee should return 400', async () => {
    const res = await app.request('/api/coffees', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Invalid Coffee',
      }),
    })

    expect(res.status).toBe(400)
  })

})
