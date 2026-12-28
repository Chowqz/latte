/* eslint-disable */
// 列表转树形结构

function listToTree(list) {
  const map = new Map()
  const root = []

  for (const item of list) {
    map.set(item.id, {
      ...item,
      children: [],
    })
  }

  map.forEach(node => {
    if (node.parentId === null) {
      root.push(node)
    } else {
      const parent = map.get(node.parentId)
      if (parent) {
        parent.children.push(node)
      }
    }
  })

  return root
}

// 示例数据
const list = [
  { id: 1, name: 'Node 1', parentId: null },
  { id: 2, name: 'Node 1.1', parentId: 1 },
  { id: 3, name: 'Node 1.2', parentId: 1 },
  { id: 4, name: 'Node 2', parentId: null },
  { id: 5, name: 'Node 2.1', parentId: 4 },
  { id: 6, name: 'Node 2.2', parentId: 4 },
  { id: 7, name: 'Node 2.1.1', parentId: 5 },
]
// 转换列表为树
const tree = listToTree(list)
console.log(tree)
