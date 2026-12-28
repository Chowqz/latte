/* eslint-disable */
// 手写Object.create

function ObjectCreate(obj) {
  function Fn() {}
  Fn.prototype = obj
  return new Fn()
}

const person = {
  sayName() {
    console.log(this.name)
  },
}

const user = ObjectCreate(person)
user.name = 'React'

user.sayName() // React
console.log(Object.getPrototypeOf(user) === person) // true
