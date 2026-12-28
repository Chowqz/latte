/* eslint-disable */
// Promise.all/Promise.race

Promise.myAll = function (taskList) {
  return new Promise((reolove, reject) => {
    const len = taskList.length
    const result = new Array(len)
    let count = 0
    for (const task of taskList) {
      Promise.resolve(task).then(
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

Promise.race = function (taskList) {
  return new Promise((resolve, reject) => {
    for (const task of taskList) {
      Promise.resolve(task).then(resolve, reject)
    }
  })
}
