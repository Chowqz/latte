/* eslint-disable */

// 发布订阅模式

class EventEmitter {
  constructor() {
    this.events = new Map()
  }

  on(event, callback) {
    if (this.events.has(event)) {
      this.events.get(event).push(callback)
    } else {
      this.events.set(event, [callback])
    }
  }

  off(event, callback) {
    if (this.events.has(event)) {
      const index = this.events
        .get(event)
        .findIndex(cb => cb === callback || cb.initialCallback === callback)
      if (index !== -1) {
        this.events.get(event).splice(index, 1)
      }

      if (!this.events.get(event).length) {
        this.events.delete(event)
      }
    }
  }

  once(event, callback) {
    const newCallback = (...args) => {
      this.off(event, newCallback)
      callback && callback(...args)
    }
    newCallback.initialCallback = callback
    this.on(event, newCallback)
  }

  emit(event, ...args) {
    const callbackQueue = this.events.get(event) || []
    ;[...callbackQueue].forEach(cb => {
      cb(...args)
    })
  }
}
