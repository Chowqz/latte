import { useSyncExternalStore } from 'react'

type Listener = () => void
type Selector<T, S> = (state: T) => S

// 状态存储类
class Store<T> {
  private state: T
  private listeners: Listener[] = []

  constructor(initialState: T) {
    this.state = initialState
  }

  getState = () => {
    return this.state
  }

  dispatch = (newState: T | ((prev: T) => T)) => {
    this.state =
      typeof newState === 'function'
        ? (newState as (prev: T) => T)(this.state)
        : newState
    this.listeners.forEach(listener => listener())
  }

  subscribe = (listener: Listener) => {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener)
    }
  }
}

// 创建状态容器
export function createStore<T>(initialState: T) {
  const store = new Store(initialState)
  return store
}

// React Hook
export function useStore<T, S>(
  store: Store<T>,
  selector: Selector<T, S> = state => state as unknown as S,
): S {
  const state = useSyncExternalStore(store.subscribe, () =>
    selector(store.getState()),
  )
  return state
}
