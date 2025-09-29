import { useState } from 'react'
import Charts from './components/TradingField/Charts'
import TopBar from './components/Top-Bar/TopBar'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <TopBar />
      <Charts />
    </div>
  )
}

export default App
