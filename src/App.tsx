import Router from './router/Router'
import { QueryProvider } from './lib/query/providers'

const App = () => {
  return (
    <QueryProvider>
      <Router />
    </QueryProvider>
  )
}

export default App