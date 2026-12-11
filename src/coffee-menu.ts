import type { Coffee, CoffeeType } from './coffee.ts'

export class CoffeeMenu {
  #items: Coffee[]

  constructor(items: Coffee[]) {
    this.#items = [...items]
  }

  get count(): number {
    return this.#items.length
  }

  listAvailable(): Coffee[] {
    return this.#items.filter((c) => c.available)
  }

  listByType(type: CoffeeType): Coffee[] {
    return this.#items.filter((c) => c.type === type)
  }

  findById(id: number): Coffee | undefined {
    return this.#items.find((c) => c.id === id)
  }

  add(coffee: Coffee): void {
    const existing = this.findById(coffee.id)
    if (existing !== undefined) {
      throw new Error(`Coffee with id ${coffee.id} already exists`)
    }
    this.#items.push(coffee)
  }

  remove(id: number): boolean {
    const index = this.#items.findIndex((c) => c.id === id)
    if (index === -1) {
      return false
    }
    this.#items.splice(index, 1)
    return true
  }

  orderTotal(ids: number[]): number {
    let total = 0
    for (const id of ids) {
      const coffee = this.findById(id)
      if (coffee === undefined) {
        throw new Error(`Coffee with id ${id} not found`)
      }
      if (!coffee.available) {
        throw new Error(`Coffee "${coffee.name}" (id ${id}) is not available`)
      }
      total += coffee.price
    }
    return total
  }

  averagePrice(): number {
    if (this.#items.length === 0) {
      return 0
    }
    const sum = this.#items.reduce((acc, c) => acc + c.price, 0)
    return sum / this.#items.length
  }
}
