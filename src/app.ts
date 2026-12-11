import { initialMenu } from './coffee.ts'
import type { Coffee } from './coffee.ts'
import {
  listAvailable,
  findCoffee,
  orderTotal,
  addCoffee,
  removeCoffee,
  averagePrice,
} from './menu-functions.ts'
import { CoffeeMenu } from './coffee-menu.ts'

// ==============================
// Part 1: Using functions
// ==============================
console.log('=== Part 1: Functions ===')

// Copy of initialMenu for Part 1 (so we don't modify the original)
const menuCopy: Coffee[] = [...initialMenu]

// List available menu items
console.log('\n--- Available Menu ---')
const available = listAvailable(menuCopy)
for (const c of available) {
  console.log(`  [${c.id}] ${c.name} (${c.type}) - ${c.price} THB`)
}

// Find coffee - found case
const found = findCoffee(menuCopy, 2)
console.log('\n--- Find Coffee (id=2) ---')
if (found !== undefined) {
  console.log(`  Found: ${found.name} - ${found.price} THB`)
} else {
  console.log('  Not found')
}

// Find coffee - not found case
const notFound = findCoffee(menuCopy, 99)
console.log('\n--- Find Coffee (id=99) ---')
if (notFound !== undefined) {
  console.log(`  Found: ${notFound.name}`)
} else {
  console.log('  Not found')
}

// Order total - success case (with duplicate ids)
console.log('\n--- Order Total [1, 2, 2] ---')
try {
  const total = orderTotal(menuCopy, [1, 2, 2])
  console.log(`  Total: ${total} THB`)
} catch (err) {
  if (err instanceof Error) {
    console.log(`  Error: ${err.message}`)
  }
}

// Order total - error case (unavailable item id=4)
console.log('\n--- Order Total [1, 4] (unavailable) ---')
try {
  const total = orderTotal(menuCopy, [1, 4])
  console.log(`  Total: ${total} THB`)
} catch (err) {
  if (err instanceof Error) {
    console.log(`  Error: ${err.message}`)
  }
}

// Order total - error case (non-existent id=99)
console.log('\n--- Order Total [1, 99] (not found) ---')
try {
  const total = orderTotal(menuCopy, [1, 99])
  console.log(`  Total: ${total} THB`)
} catch (err) {
  if (err instanceof Error) {
    console.log(`  Error: ${err.message}`)
  }
}

// Add coffee
const newCoffee: Coffee = { id: 7, name: 'Cocoa', price: 55, type: 'hot', available: true }
addCoffee(menuCopy, newCoffee)
console.log(`\n--- Added: ${newCoffee.name} ---`)
console.log(`  Menu count: ${menuCopy.length}`)

// Remove coffee
const removed = removeCoffee(menuCopy, 7)
console.log(`\n--- Remove (id=7): ${removed} ---`)
console.log(`  Menu count: ${menuCopy.length}`)

// Average price
const avg = averagePrice(menuCopy)
console.log(`\n--- Average Price: ${avg.toFixed(2)} THB ---`)

// ==============================
// Part 2: Using CoffeeMenu class
// ==============================
console.log('\n\n=== Part 2: CoffeeMenu Class ===')

const coffeeMenu = new CoffeeMenu(initialMenu)

// List available
console.log('\n--- Available Menu ---')
const availableClass = coffeeMenu.listAvailable()
for (const c of availableClass) {
  console.log(`  [${c.id}] ${c.name} (${c.type}) - ${c.price} THB`)
}

// List by type
console.log('\n--- Iced Menu ---')
const icedMenu = coffeeMenu.listByType('iced')
for (const c of icedMenu) {
  console.log(`  [${c.id}] ${c.name} - ${c.price} THB`)
}

// Find by id - found
const foundClass = coffeeMenu.findById(3)
console.log('\n--- Find Coffee (id=3) ---')
if (foundClass !== undefined) {
  console.log(`  Found: ${foundClass.name} - ${foundClass.price} THB`)
} else {
  console.log('  Not found')
}

// Find by id - not found
const notFoundClass = coffeeMenu.findById(99)
console.log('\n--- Find Coffee (id=99) ---')
if (notFoundClass !== undefined) {
  console.log(`  Found: ${notFoundClass.name}`)
} else {
  console.log('  Not found')
}

// Order total - success (with duplicate ids)
console.log('\n--- Order Total [1, 2, 2] ---')
try {
  const total = coffeeMenu.orderTotal([1, 2, 2])
  console.log(`  Total: ${total} THB`)
} catch (err) {
  if (err instanceof Error) {
    console.log(`  Error: ${err.message}`)
  }
}

// Order total - error case
console.log('\n--- Order Total [1, 4] (unavailable) ---')
try {
  const total = coffeeMenu.orderTotal([1, 4])
  console.log(`  Total: ${total} THB`)
} catch (err) {
  if (err instanceof Error) {
    console.log(`  Error: ${err.message}`)
  }
}

// Add coffee
const newCoffee2: Coffee = { id: 7, name: 'Cocoa', price: 55, type: 'hot', available: true }
coffeeMenu.add(newCoffee2)
console.log(`\n--- Added: ${newCoffee2.name} ---`)
console.log(`  Menu count: ${coffeeMenu.count}`)

// Remove coffee
const removedClass = coffeeMenu.remove(7)
console.log(`\n--- Remove (id=7): ${removedClass} ---`)
console.log(`  Menu count: ${coffeeMenu.count}`)

// Average price
const avgClass = coffeeMenu.averagePrice()
console.log(`\n--- Average Price: ${avgClass.toFixed(2)} THB ---`)

// ==============================
// Verify initialMenu is not modified
// ==============================
console.log(`\n\n=== Verify: initialMenu count = ${initialMenu.length} ===`)

