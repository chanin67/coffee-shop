
import { describe, it, expect } from 'vitest'
import {
  CoffeeService,
  type NewCoffee,
} from '../services/CoffeeService'

const sampleCoffee: NewCoffee = {
  name: 'Americano',
  price: 50,
  type: 'hot',
  description: 'กาแฟดำร้อน',
  available: true,
}

describe('CoffeeService', () => {

  it('should assign ID automatically', async () => {
    const service = new CoffeeService([
      sampleCoffee,
      { ...sampleCoffee, name: 'Latte' },
    ])

    const coffees = await service.findAll()

    expect(coffees[0].id).toBe(1)
    expect(coffees[1].id).toBe(2)
  })

  it('should create coffee and find it by ID', async () => {
    const service = new CoffeeService()

    const newCoffee = await service.create(sampleCoffee)
    const foundCoffee = await service.findById(newCoffee.id)

    expect(newCoffee.id).toBe(1)
    expect(foundCoffee).toEqual(newCoffee)
  })

  it('should update only provided fields', async () => {
    const service = new CoffeeService([sampleCoffee])

    const updatedCoffee = await service.update(1, {
      price: 0,
      available: false,
    })

    expect(updatedCoffee?.price).toBe(0)
    expect(updatedCoffee?.available).toBe(false)
    expect(updatedCoffee?.name).toBe('Americano')
  })

  it('should return undefined when coffee ID does not exist', async () => {
    const service = new CoffeeService([sampleCoffee])

    const updatedCoffee = await service.update(999, {
      name: 'New Name',
    })

    const foundCoffee = await service.findById(999)

    expect(updatedCoffee).toBeUndefined()
    expect(foundCoffee).toBeUndefined()
  })

  it('should remove coffee and return false when removing again', async () => {
    const service = new CoffeeService([sampleCoffee])

    const firstRemove = await service.remove(1)
    const secondRemove = await service.remove(1)

    expect(firstRemove).toBe(true)
    expect(secondRemove).toBe(false)
  })

})
