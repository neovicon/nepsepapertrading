import { useState } from 'react'
import Charts from './components/TradingField/Charts'
import TopBar from './components/Top-Bar/TopBar'
import './App.css'
import { ThemeProvider } from './components/ThemeContext'

function App() {
  const [count, setCount] = useState(0)

  return (
    <ThemeProvider>
      <TopBar />
      <Charts />
    </ThemeProvider>
  )
}

export default App
