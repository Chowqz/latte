import { useRoutes } from 'react-router-dom'
import { genRouteMap } from './router'

const c = 3
console.log(c)

function App() {
  const element = useRoutes(genRouteMap())
  return element
}

export default App
