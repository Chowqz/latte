import React, { useState } from 'react'
import { createStore, useStore } from '.'

// 创建store
const counterStore = createStore({
  count: 0,
  text: 'hello',
})

// 在组件中使用
function Counter() {
  const count = useStore(counterStore, state => state.count)
  const dispatch = counterStore.dispatch
  const [keyword, setKeyword] = useState('')
  console.log(count)

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(s => ({ ...s, count: s.count + 1 }))}>
        Increment
      </button>
      <input
        type="text"
        value={keyword}
        onChange={e => setKeyword(e.target.value)}
      />
      <TextDisplay />
    </div>
  )
}

function TextDisplay() {
  const text = useStore(counterStore, state => state.text)
  console.log(text)
  return <p>Text: {text}</p>
}

const todosStore = createStore<{
  list: number[]
}>({
  list: [1, 2, 3],
})

const TodoItem = (props: { index: number }) => {
  const val = useStore(todosStore, state => state.list[props.index])

  console.log(val)

  const update = () => {
    todosStore.dispatch(prev => {
      prev.list[props.index]++
      return prev
    })
  }

  return <div onClick={update}>number: {val}</div>
}

const Todos = () => {
  const list = useStore(todosStore, state => state.list)

  return (
    <div>
      {list.map((item, index) => {
        return <TodoItem key={index} index={index} />
      })}
    </div>
  )
}

const Item = (props: { val: number; index: number; update: any }) => {
  console.log(props.val)

  const update = () => {
    props.update((prev: any) => {
      prev[props.index]++
      return [...prev]
    })
  }

  return <div onClick={update}> {props.val}</div>
}

const ListItem = React.memo(Item)

const List = () => {
  const [list, setList] = useState<number[]>([1, 2, 3])

  return (
    <div>
      {list.map((item, index) => {
        return (
          <ListItem key={index} val={item} index={index} update={setList} />
        )
      })}
    </div>
  )
}

const Demo = () => {
  return (
    <>
      <Counter />
      <Todos />
      <List />
    </>
  )
}

export default Demo
