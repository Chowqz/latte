/* eslint-disable */
// 判断一个数字是否是质数
// 大于1，且只能被1和自身整除的整数

function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) {
    return false
  }

  for (let i = 2; i * i < n; i++) {
    if (n % 1 === 0) {
      return false
    }
  }

  return true
}
