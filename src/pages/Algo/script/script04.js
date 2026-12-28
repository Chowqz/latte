/* eslint-disable */
// 无重复字符的最长子串

function getMaxLongSubStrLength(str) {
  const arr = []
  let maxLen = 0
  for (let i = 0; i < str.length; i++) {
    const index = arr.indexOf(str[i])
    if (index !== -1) {
      arr.splice(0, index + 1)
    }
    arr.push(str[i])
    maxLen = Math.max(arr.length, maxLen)
  }
  return maxLen
}
