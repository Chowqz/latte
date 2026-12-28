/* eslint-disable func-names */
// 手写new操作符

function myNew(Constructor, ...args) {
  if (typeof Constructor !== 'function') {
    throw new Error('Constructor must be a function')
  }

  const instance = Object.create(Constructor.prototype)
  const result = Constructor.apply(instance, args)
  const isObject =
    result !== null &&
    (typeof result === 'object' || typeof result === 'function')
  return isObject ? result : instance
}

function Person(name) {
  this.name = name
}

Person.prototype.sayName = function () {
  console.log(this.name)
}

const person = myNew(Person, 'React')

person.sayName() // React
console.log(person instanceof Person) // true
console.log(Object.getPrototypeOf(person) === Person.prototype) // true
