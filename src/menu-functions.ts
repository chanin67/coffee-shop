import type { Coffee } from './coffee.ts'

export function listAvailable(menu: Coffee[]): Coffee[] {
  return menu.filter((c) => c.available)
}

export function findCoffee(menu: Coffee[], id: number): Coffee | undefined {
  return menu.find((c) => c.id === id)
}

export function orderTotal(menu: Coffee[], ids: number[]): number {
  let total = 0
  for (const id of ids) {
    const coffee = findCoffee(menu, id)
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

export function addCoffee(menu: Coffee[], coffee: Coffee): void {
  const existing = findCoffee(menu, coffee.id)
  if (existing !== undefined) {
    throw new Error(`Coffee with id ${coffee.id} already exists`)
  }
  menu.push(coffee)
}

export function removeCoffee(menu: Coffee[], id: number): boolean {
  const index = menu.findIndex((c) => c.id === id)
  if (index === -1) {
    return false
  }
  menu.splice(index, 1)
  return true
}

export function averagePrice(menu: Coffee[]): number {
  if (menu.length === 0) {
    return 0
  }
  const sum = menu.reduce((acc, c) => acc + c.price, 0)
  return sum / menu.length
}

