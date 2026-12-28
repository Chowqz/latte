/* eslint-disable */
// 是否是有效括号

function isValid(str) {
  const map = new Map([
    ['(', ')'],
    ['[', ']'],
    ['{', '}'],
  ])
  const stack = []
  for (let i = 0; i < str.length; i++) {
    if (map.has(str[i])) {
      stack.push(str[i])
    } else if (str[i] !== map.get(stack.pop())) {
      return false
    }
  }

  return arr.length === 0
}
