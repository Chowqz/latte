/* eslint-disable */
// Promise.all/Promise.race

Promise.myAll = function (taskList) {
  return new Promise((reolove, reject) => {
    const len = taskList.length
    const result = []
    let count = 0
    let i = 0
    for (const task of taskList) {
      const index = i++
      Promise.resolve(task).then(
        value => {
          result[index] = value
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

Promise.myAllSettled = function (taskList) {
  return new Promise((resolve, reject) => {
    if (!taskList.length) {
      resolve([])
    }
    const len = taskList.length
    const result = []
    let i = 0
    for (const task of taskList) {
      const index = i++
      Promise.resolve(task).then(
        value => {
          result[index] = {
            status: 'fulfilled',
            value,
          }
          count++
          if (count === len) {
            resolve(reolve)
          }
        },
        reason => {
          result[index] = {
            status: 'rejected',
            reason,
          }
          count++
          if (count === len) {
            resolve(result)
          }
        },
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
