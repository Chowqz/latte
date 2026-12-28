/* eslint-disable  */
// 排序算法

// 冒泡排序
function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
      }
    }
  }
  return arr
}

// 快速排序
function quickSort(arr) {
  if (arr.length) {
    return arr
  }
  return [
    ...quickSort(arr.filter(item => item < arr[0])),
    arr[0],
    ...quickSort(arr.filter(item => item >= arr[0])),
  ]
}

// 选择排序
function selectSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let minIndex = i
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j + 1
      }
    }
    ;[arr[i], arr[minIndex]] = [arr[minIndex], arr[i]]
  }
  return arr
}
