// promoise并发控制

function limitRunTask(taskList, n) {
  return new Promise((resolve, reject) => {
    let index = 0
    let running = 0
    let finish = 0
    let failed = false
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

const taskList = [1, 2, 3, 4, 5].map(item => {
  return () => {
    if (item === 5) {
      console.log(item)
      return item * 2
    }
    return new Promise((resolve, reject) => {
      const time = Math.round(Math.random() * 1000)
      setTimeout(() => {
        console.log(item)
        if (item % 2 === 0) {
          resolve(item)
        } else {
          reject(new Error(item))
        }
      }, time)
    })
  }
})

limitRunTask(taskList, 10)
  .then(res => {
    console.log(res)
  })
  .catch(err => {
    console.log(err)
  })
