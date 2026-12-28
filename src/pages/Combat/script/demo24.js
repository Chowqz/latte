// 数组去重

// 基础数据类型
function unique(arr) {
  const map = new Map()
  arr.forEach(item => {
    map.set(item, item)
  })
  return [...map.values()]
}

console.log(unique([1, 2, 2, 3, 1]))

// 数组对象去重，根据某个键的值去重
function uniqueBy(arr, keyFn = v => v) {
  const map = new Map()
  arr.forEach(item => {
    const key = keyFn(item)
    if (!map.has(key)) {
      map.set(key, item)
    }
  })
  return [...map.values()]
}

const singers = [
  { id: 1, name: 'Leslie Cheung' },
  { id: 1, name: 'Leslie Cheung' },
  { id: 2, name: 'Eason Chan' },
]

// unique不能直接对引用数据类型去重
console.log(unique(singers))
console.log(uniqueBy(singers, item => item.id))
