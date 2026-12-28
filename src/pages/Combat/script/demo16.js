/* eslint-disable */
// 实现数组flat

// Array.flat(Infinity)

const flat = (arr, n) => {
  if (n > 0) {
    return arr.reduce((total, item) => {
      if (Array.isArray(item)) {
        return [...total, flat(item, i--)]
      } else {
        return [...total, item]
      }
    }, [])
  }
  return arr
}
