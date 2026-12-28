/* eslint-disable */
// 字符串相加（大数加法）

function addString(num1, num2) {
  if (!num1.length) return num2
  if (!num2.length) return num1

  const res = []
  let plus = 0
  let i = num1.length - 1
  let j = num2.length - 1
  while (i > 0 || j > 0 || plus > 0) {
    const m = i >= 0 ? parseInt(num1[i]) : 0
    const n = j >= 0 ? parseInt(num2[j]) : 0
    const sum = m + n + plus
    const cur = sum % 10
    res.unshift(cur)
    plus = sum >= 10 ? 1 : 0
    i--
    j--
  }
  return res.join('')
}

console.log(addString('123', '77'))
