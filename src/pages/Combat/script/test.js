/* eslint-disable */

Array.prototype.myForEach = function (fn, thisValue) {
  const arr = this
  const length = arr.length
  for (let i = 0; i < length; i++) {
    if (i in arr) {
      fn.call(thisValue, arr[i], i, arr)
    }
  }
}

Array.prototype.myMap = function (fn, thisValue) {
  const arr = this
  const length = arr.length
  const result = new Array(length)

  for (let i = 0; i < length; i++) {
    if (i in arr) {
      result[i] = fn.call(thisValue, arr[i], i, arr)
    }
  }
  return result
}

Array.prototype.myFilter = function (fn, thisValue) {
  const arr = this
  const length = arr.length
  const result = []

  for (let i = 0; i < length; i++) {
    if (i in arr) {
      const res = fn.call(thisValue, arr[i], i, arr)
      if (res) {
        result.push(arr[i])
      }
    }
  }
  return result
}

Array.prototype.myEvery = function (fn, thisValue) {
  const arr = this
  const length = arr.length

  for (let i = 0; i < length; i++) {
    if (i in arr) {
      const res = fn.call(thisValue, arr[i], i, arr)
      if (!res) {
        return false
      }
    }
  }
  return true
}

Array.prototype.mySome = function (fn, thisValue) {
  const arr = this
  const length = arr.length

  for (let i = 0; i < length; i++) {
    if (i in arr) {
      const res = fn.call(thisValue, arr[i], i, arr)
      if (res) {
        return true
      }
    }
  }
  return false
}

Array.prototype.myReduce = function (fn, initialValue) {
  const arr = this
  const length = arr.length

  let i = 0
  let total

  if (arguments.length > 2) {
    total = initialValue
  } else {
    while (i < length && !(i in arr)) {
      i++
    }
    if (i === length) {
      throw new Error('empty')
    }
    total = arr[i++]
  }

  while (i < length) {
    if (i in arr) {
      total = fn(total, arr[i], i, arr)
    }
    i++
  }
  return total
}

function debounce(fn, delay, immediate) {
  let timer = null
  return function (...args) {
    const context = this
    clearTimeout(timer)
    if (immediate) {
      if (!timer) {
        fn.apply(context, args)
        timer = setTimeout(() => {
          timer = null
        }, delay)
      } else {
        timer = setTimeout(() => {
          fn.apply(context, args)
          timer = null
        }, delay)
      }
    } else {
      timer = setTimeout(() => {
        fn.apply(context, args)
        timer = null
      }, delay)
    }
  }
}

function throttle(fn, delay) {
  let timer = null
  return function (...args) {
    if (!timer) {
      const context = this
      timer = setTimeout(() => {
        fn.apply(context, args)
        timer = null
      }, delay)
    }
  }
}

Promise.myAll = function (taskList) {
  return new Promise((resolve, reject) => {
    const len = taskList.length
    const result = []
    let count = 0
    for (let index = 0; index < len; index++) {
      taskList[i].then(
        value => {
          result[i] = value
          count++
          if (count === len) {
            resolve(result)
          }
        },
        err => reject(err),
      )
    }
  })
}

Promise.myRace = function (taskList) {
  return new Promise((resolve, reject) => {
    for (const task of taskList) {
      Promise.resolve(task).then(resolve, reject)
    }
  })
}

const obj = {
  name: 'obj',
  [Symbol.iterator]() {
    const values = Object.values(this)
    let i = 0
    return {
      next() {
        if (i < values.length) {
          return {
            value: values[i],
            done: false,
          }
        }
        return {
          value: undefined,
          done: true,
        }
      },
    }
  },
}

function limitRunTask(taskList, n) {
  return new Promise((resolve, reject) => {
    let index = 0,
      running = 0,
      finish = 0
    failed = false
    const result = new Array(taskList.length)
    function run() {
      if (failed) {
        return
      }
      if (finish === taskList.length) {
        resolve(result)
        return
      }
      while (running < n && index < taskList.length) {
        running++
        let currentIndex = index++
        Promise.resolve(taskList[currentIndex]()).then(
          value => {
            result[currentIndex] = value
            running--
            finish++
            run()
          },
          err => {
            failed = true
            reject(err)
          },
        )
      }
    }
    run()
  })
}
