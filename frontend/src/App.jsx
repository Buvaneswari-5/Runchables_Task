
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import CreateMessage from './pages/CreateMessage'
import DatabaseMessages from './pages/DatabaseMessages'
import RedisMessages from './pages/RedisMessages'
import Navbar from './components/Navbar'

function App() {


  return (
    <>
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<CreateMessage />} />
        <Route path="/database-messages" element={<DatabaseMessages />} />
        <Route path="/redis-messages" element={<RedisMessages />} />
      </Routes>
    </Router>
</>
  )
}

export default App
