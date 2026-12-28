// 两数之和 - 给定一个数组 nums 和一个目标值 target，在该数组中找出和为目标值的两个数

function twoNumSum(arr, sum) {
  const map = new Map()
  for (let i = 0; i < arr.length; i++) {
    const num = sum - arr[i]
    if (map.has(num)) {
      return [map.get(num), i]
    }
    map.set(arr[i], i)
  }
  return []
}

const arr = [2, 2, 11, 15]
const sum = 4

console.log(twoNumSum(arr, sum))
