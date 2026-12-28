/* eslint-disable */
// 爬楼梯 - 斐波那契数列

function fibonacci(n) {
  if (n <= 0) {
    throw new Error('n必须大于0')
  }

  let a = 0
  let b = 1
  for (let i = 1; i < n; i++) {
    let num = a + b
    a = b
    b = num
  }
  return b
}

function myFibonacci(n) {
  if (n <= 0) {
    throw new Error('n必须大于0')
  }
  if (n <= 2) {
    return 1
  }

  return myFibonacci(n - 1) + myFibonacci(n - 2)
}

console.log(fibonacci(5))
