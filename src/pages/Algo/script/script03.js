/* eslint-disable */
// 判断是否是回文字符串

function isReverseStr(str) {
  return str.split('').reverse().join('') === str
}

function isReverseString(str) {
  const len = str.length
  let i = 0
  while (i < len) {
    if (str[i] !== str[len - i]) {
      return false
    }
    i++
  }
  return true
}
