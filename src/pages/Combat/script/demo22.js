// 实现数组的乱序输出
// Math.random() 返回一个范围为 [0, 1) 的伪随机小数：包含 0，不包含 1

function randomArray(arr) {
  const list = [...arr]

  for (let i = list.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[randomIndex]] = [list[randomIndex], list[i]]
  }

  return list
}

const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

console.log(randomArray(arr))
